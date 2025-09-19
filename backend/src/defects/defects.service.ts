import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Defect } from './defect.entity';

@Injectable()
export class DefectsService {
  constructor(
    @InjectRepository(Defect)
    private defectRepo: Repository<Defect>,
  ) {}

  async getSummaryByRoll(rollId: string) {
    try {
      const summary = await this.defectRepo
        .createQueryBuilder('d')
        .select('d.type', 'type')
        .addSelect('COUNT(*)', 'count')
        .addSelect('AVG(d.size_mm)', 'avg_size')
        .addSelect('MIN(d.size_mm)', 'min_size')
        .addSelect('MAX(d.size_mm)', 'max_size')
        .where('d.roll_id = :rollId', { rollId }) 
        .groupBy('d.type')
        .orderBy('count', 'DESC')
        .getRawMany();
  
      return summary.map(r => ({
        type: r.type,
        count: Number(r.count),
        avg_size: r.avg_size ? Number(r.avg_size) : null,
        min_size: r.min_size ? Number(r.min_size) : null,
        max_size: r.max_size ? Number(r.max_size) : null,
      }));
    } catch (error) {
      console.error(`Failed to get defect summary for roll ${rollId}:`, error);
      throw new Error('Unable to retrieve defect summary');
    }
  }
}