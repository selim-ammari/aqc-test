import { Controller, Get, Param } from '@nestjs/common';
import { DefectsService } from './defects.service';

@Controller('rolls/:rollId/defects')
export class DefectsController {
  constructor(private readonly defectsService: DefectsService) {}

  @Get('summary')
  async getSummary(@Param('rollId') rollId: string) {
    return {
      rollId,
      summary: await this.defectsService.getSummaryByRoll(rollId),
    };
  }
}