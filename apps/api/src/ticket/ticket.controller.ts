import { Controller, Post, Get, Body, Param, Req, UseGuards } from '@nestjs/common';
import { TicketService } from './ticket.service';

@Controller('tickets')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  async createTicket(@Req() req: any, @Body() createDto: any) {
    // Mock user ID for now
    const mockUserId = 'mock-user-id';
    return this.ticketService.createTicket(mockUserId, createDto);
  }

  @Get(':id')
  async getTicketDetails(@Param('id') id: string) {
    return this.ticketService.getTicketDetails(id);
  }

  @Post(':id/approve')
  async approveTicket(@Param('id') id: string, @Body('comments') comments: string) {
    const mockUserId = 'mock-approver-id';
    return this.ticketService.approveTicket(mockUserId, id, comments);
  }

  @Post(':id/reject')
  async rejectTicket(@Param('id') id: string, @Body('comments') comments: string) {
    const mockUserId = 'mock-approver-id';
    return this.ticketService.rejectTicket(mockUserId, id, comments);
  }
}
