import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('defects') // facultatif si le nom de la table est le même
export class Defect {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'roll_id' })
  roll_id: string;

  @Column({ name: 'type' })
  type: string;

  @Column({ name: 'size_mm', type: 'float' })
  size_mm: number;

  @Column({ name: 'x_normalized', type: 'float' })
  x_normalized: number;

  @Column({ name: 'y_normalized', type: 'float' })
  y_normalized: number;
}