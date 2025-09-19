import { DataSource } from 'typeorm';
import { Defect } from './defects/defect.entity';
import * as dotenv from 'dotenv';
dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Defect],
  synchronize: true,
});

async function seed() {
  await AppDataSource.initialize();
  console.log('DB connected, seeding data...');

  const defectRepo = AppDataSource.getRepository(Defect);

  await defectRepo.clear();
  
  const defects: Partial<Defect>[] = [];
  const types = ['hole', 'stain', 'weave', 'tear'];
  const rollIds = ['roll-1', 'roll-2'];

  for (const rollId of rollIds) {
    for (let i = 0; i < 20; i++) {
      defects.push({
        roll_id: rollId,
        type: types[Math.floor(Math.random() * types.length)],
        size_mm: parseFloat((Math.random() * 5 + 0.5).toFixed(2)),
        x_normalized: parseFloat(Math.random().toFixed(2)),
        y_normalized: parseFloat(Math.random().toFixed(2)),
      });
    }
  }

  await defectRepo.save(defects);
  console.log(`Seeded ${defects.length} defects`);
  await AppDataSource.destroy();
}

seed().catch((err) => console.error(err));