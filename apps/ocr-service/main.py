import json
import os
import sys
import pika
import psycopg2
from ocr_engine import OCREngine

RABBITMQ_HOST = os.environ.get("RABBITMQ_HOST", "127.0.0.1")
QUEUE_NAME = "medical_ocr_queue"
DATABASE_URL = os.environ.get("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/ticketing")

def get_db_connection():
    try:
        return psycopg2.connect(DATABASE_URL)
    except Exception as e:
        print(f"[OCR Service] Database connection error: {e}")
        return None

def update_ticket_ocr(ticket_id, is_verified, summary):
    conn = get_db_connection()
    if not conn:
        print("[OCR Service] Failed to connect to DB to update ticket.")
        return
    try:
        cursor = conn.cursor()
        query = 'UPDATE "Ticket" SET "ocrVerified" = %s, "ocrSummary" = %s WHERE "id" = %s'
        cursor.execute(query, (is_verified, summary, ticket_id))
        conn.commit()
        cursor.close()
        conn.close()
        print(f"[OCR Service] Successfully updated Ticket {ticket_id} with EasyOCR verification result.")
    except Exception as e:
        print(f"[OCR Service] Error updating ticket in DB: {e}")

def callback(ch, method, properties, body):
    try:
        data = json.loads(body)
        print(f"[OCR Service] Received OCR task for Ticket ID: {data.get('ticketId')}")
        
        ticket_id = data.get("ticketId")
        file_path = data.get("filePath", "")
        
        engine = OCREngine()
        result = engine.process_image(file_path)
        
        print(f"[OCR Service] Analysis result: Verified={result['is_verified']}, Summary={result['summary']}")
        
        if ticket_id:
            update_ticket_ocr(ticket_id, result["is_verified"], result["summary"])
            
        ch.basic_ack(delivery_tag=method.delivery_tag)
    except Exception as e:
        print(f"[OCR Service] Error processing message: {e}")
        ch.basic_ack(delivery_tag=method.delivery_tag)

def main():
    print(f"[OCR Service] Connecting to RabbitMQ at {RABBITMQ_HOST}...")
    try:
        connection = pika.BlockingConnection(pika.ConnectionParameters(host=RABBITMQ_HOST))
        channel = connection.channel()
        channel.queue_declare(queue=QUEUE_NAME, durable=True)
        
        channel.basic_qos(prefetch_count=1)
        channel.basic_consume(queue=QUEUE_NAME, on_message_callback=callback)
        
        print(f"[OCR Service] EasyOCR Worker listening on queue '{QUEUE_NAME}'. Waiting for medical attachments...")
        channel.start_consuming()
    except Exception as e:
        print(f"[OCR Service] Failed to start RabbitMQ consumer: {e}")

if __name__ == "__main__":
    main()
