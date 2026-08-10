# Message Broker Selection: RabbitMQ vs Kafka

This document provides a detailed comparison between RabbitMQ and Apache Kafka for communication between streams/services, including their pros, cons, and setup processes. It also includes a recommendation for the current Enterprise Ticketing System.

## Overview

### RabbitMQ
RabbitMQ is a traditional, general-purpose message broker that implements the Advanced Message Queuing Protocol (AMQP). It's designed to deliver messages from producers to consumers through a push model, ensuring that messages are reliably delivered and processed.

### Apache Kafka
Apache Kafka is a distributed event streaming platform. Instead of a traditional queue, it operates as an append-only log. It uses a pull model where consumers pull messages from topics at their own pace. It is designed for high-throughput, fault-tolerant, and scalable event streaming.

---

## Advantages and Disadvantages

### RabbitMQ

**Advantages:**
- **Flexible Routing:** Offers complex routing capabilities through exchanges (Direct, Topic, Fanout, Headers).
- **Priority Queues:** Supports message prioritization natively.
- **Ease of Use:** Has a user-friendly management UI and is generally easier to grasp for traditional message queuing patterns.
- **Message Acknowledgment:** Robust delivery acknowledgments and built-in retry mechanisms (e.g., dead-letter queues).

**Disadvantages:**
- **Throughput:** Can struggle with massive throughput compared to Kafka (though still capable of tens of thousands of messages per second).
- **Message Retention:** Messages are deleted once consumed. It's not suitable for replaying past messages.

### Apache Kafka

**Advantages:**
- **High Throughput & Scalability:** Designed to handle millions of messages per second. Highly horizontally scalable.
- **Message Retention:** Stores messages for a configured period (or forever). Consumers can replay messages from any offset.
- **Stream Processing:** Ecosystem includes Kafka Streams and ksqlDB for real-time stream processing.

**Disadvantages:**
- **Complexity:** Harder to set up, manage, and understand (requires managing Zookeeper/KRaft, partitions, consumer groups).
- **No Native Complex Routing:** Routing logic must be implemented in the application layer.
- **Resource Intensive:** Requires more infrastructure resources to run effectively.

---

## Ease of Use and Setup

**RabbitMQ** is significantly **easier to use and setup**. You can run it locally with a single Docker command and immediately have access to a web-based management UI to create queues, exchanges, and monitor messages. It works great out-of-the-box for most standard microservice communication patterns.

**Kafka**, on the other hand, is more complex. While KRaft has simplified things by removing the Zookeeper dependency, it still requires understanding partitions, replication factors, and offsets. The ecosystem is vast, which introduces a steeper learning curve.

---

## Reliability and Stability

Both are highly reliable and stable, but they achieve it differently:

- **RabbitMQ** ensures reliability through message acknowledgments, durable queues, and Publisher Confirms. It guarantees that a message reaches its destination.
- **Kafka** ensures stability through its distributed architecture, data replication across brokers, and persistence to disk. It's built to withstand node failures without losing data and is extremely stable under heavy, continuous load.

For **long-term data retention and replayability**, Kafka is the undisputed winner. For **guaranteed delivery of discrete tasks**, RabbitMQ excels.

---

## Recommendation for this System (Ticketing System)

For an **Enterprise Ticketing System**, **RabbitMQ** is typically the more suitable choice, especially in the initial and growth phases.

**Why RabbitMQ?**
1. **Task-Based Communication:** Ticketing systems usually rely on discrete events (e.g., "Send Ticket Email", "Process Payment", "Update Status"). RabbitMQ's traditional queuing and routing are perfect for this.
2. **Complex Routing:** You might need to route ticketing events based on priority or type (e.g., high-priority IT tickets vs. low-priority facility tickets). RabbitMQ's topic and direct exchanges handle this natively.
3. **Simplicity:** The overhead of managing Kafka is rarely justified unless you are processing massive streams of telemetry data or need strict event sourcing with replayability.
4. **Integration with NestJS:** Since the API is built with NestJS, RabbitMQ integrates seamlessly with NestJS microservices.

*Note: If the system requires complex event sourcing, analytics on every single state change of a ticket over years, or ingesting millions of logs/metrics, Kafka would be reconsidered.*

---

## Setup Commands (Using Docker)

Below are the terminal commands to quickly set up either broker locally for development.

### Setting up RabbitMQ

Run a RabbitMQ container with the management plugin enabled:

```bash
docker run -d \
  --name rabbitmq \
  -p 5672:5672 \
  -p 15672:15672 \
  rabbitmq:3-management
```
*Access the management UI at `http://localhost:15672` (username: `guest`, password: `guest`).*

### Setting up Apache Kafka (with KRaft)

Run a Kafka container (using bitnami's image) in KRaft mode (no Zookeeper needed):

```bash
docker run -d \
  --name kafka \
  -p 9092:9092 \
  -e KAFKA_ENABLE_KRAFT=yes \
  -e KAFKA_CFG_PROCESS_ROLES=broker,controller \
  -e KAFKA_CFG_CONTROLLER_LISTENER_NAMES=CONTROLLER \
  -e KAFKA_CFG_LISTENERS=PLAINTEXT://:9092,CONTROLLER://:9093 \
  -e KAFKA_CFG_LISTENER_SECURITY_PROTOCOL_MAP=CONTROLLER:PLAINTEXT,PLAINTEXT:PLAINTEXT \
  -e KAFKA_CFG_ADVERTISED_LISTENERS=PLAINTEXT://127.0.0.1:9092 \
  -e KAFKA_BROKER_ID=1 \
  -e KAFKA_CFG_CONTROLLER_QUORUM_VOTERS=1@127.0.0.1:9093 \
  -e ALLOW_PLAINTEXT_LISTENER=yes \
  bitnami/kafka:latest
```
*Kafka will be available at `localhost:9092`.*
