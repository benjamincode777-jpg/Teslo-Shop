import { Module } from '@nestjs/common';
import { ConfigModule } from "@nestjs/config"
import { TypeOrmModule } from "@nestjs/typeorm"
import { ProductsModule } from './products/products.module';
import { CommonModule } from './common/common.module';

@Module({
  //*Variables de entorno 
  imports: [
    ConfigModule.forRoot(),
    //*Conexion a la BD
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT!,
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      //*esto lee automaticamente las entidades de los modulos
      autoLoadEntities: true,
      //*cambio en las entidades las sincroniza
      synchronize: true

    }),
    ProductsModule,
    CommonModule,
  ],

})
export class AppModule { }
