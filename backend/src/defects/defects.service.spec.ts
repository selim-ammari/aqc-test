import { Test, TestingModule } from '@nestjs/testing';
import { DefectsService } from './defects.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Defect } from './defect.entity';
import { Repository } from 'typeorm';

describe('DefectsService', () => {
  let service: DefectsService;
  let repo: Repository<Defect>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DefectsService,
        {
          provide: getRepositoryToken(Defect),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<DefectsService>(DefectsService);
    repo = module.get<Repository<Defect>>(getRepositoryToken(Defect));
  });

  it('should return a summary array', async () => {
    const mockData = [
      { type: 'hole', count: '2', avg_size: '1.5', min_size: '1', max_size: '2' },
    ];
    jest.spyOn(repo, 'createQueryBuilder').mockImplementation(() => {
      return {
        select: jest.fn().mockReturnThis(),
        addSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        groupBy: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        getRawMany: jest.fn().mockResolvedValue(mockData),
      } as any;
    });

    const summary = await service.getSummaryByRoll('roll-1');
    expect(summary).toEqual([
      { type: 'hole', count: 2, avg_size: 1.5, min_size: 1, max_size: 2 },
    ]);
  });

  it('should throw an error if the query fails', async () => {
    jest.spyOn(repo, 'createQueryBuilder').mockImplementation(() => {
      return {
        select: jest.fn().mockReturnThis(),
        addSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        groupBy: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        getRawMany: jest.fn().mockRejectedValue(new Error('DB error')),
      } as any;
    });

    await expect(service.getSummaryByRoll('roll-1')).rejects.toThrow('Unable to retrieve defect summary');
  });
});