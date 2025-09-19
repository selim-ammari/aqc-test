import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DefectsModule } from "./defects/defects.module";
import { Defect } from "./defects/defect.entity";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "selim",
      password: "",
      database: "aqc_db",
      entities: [Defect],
      synchronize: true,
    }),
    DefectsModule,
  ],
})
export class AppModule {}