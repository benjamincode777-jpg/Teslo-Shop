import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { validate as isUUID } from "uuid"

@Injectable()
export class ProductsService {

  private readonly logger = new Logger("ProductsService")

  constructor(
    //*injeccion de repositorio a travez del contructor
    //*a dentro del colcoamos la entidad
    @InjectRepository(Product)
    //*private es para que solo se use aqui
    //*readonly es para que no se pueda modificar
    //* Repository<Product> es el tipo de dato
    private readonly productRepository: Repository<Product>
  ) { }

  async create(createProductDto: CreateProductDto) {
    try {
      //*se crea la instancia o objeto producto
      const product = this.productRepository.create(createProductDto)
      //*se guarda el objeto en la bd
      await this.productRepository.save(product)
      return product

    } catch (error) {
      this.handleDBExceptions(error)
    }
  }

  async findAll(paginationDto: PaginationDto) {
    //*es opcional esto pero si no viene el default es como esta
    const { limit = 10, offset = 0 } = paginationDto
    const product = await this.productRepository.find({
      take: limit,
      skip: offset
    })
    return product
  }

  async findOne(term: string) {
    let product: Product | null = null

    if (isUUID(term)) {
      product = await this.productRepository.findOneBy({ id: term })
    } else {
      //createQueryBuilder es una forma de construir consultas sql mas personalizadas
      const queryBuilder = this.productRepository.createQueryBuilder()
      //* title=:title or slug=:slug es una consulta sql pero se hace asi para evitar inyeccion de codigo sql
      product = await queryBuilder.where(` UPPER(title) =:title or slug =:slug `, {
        title: term.toUpperCase(),
        slug: term.toLowerCase()
        //*getOne()es para que traiga un objeto, LIMIT 1
      }).getOne();
    }
    if (!product) {
      throw new NotFoundException("no encontramos el producto")
    }
    return product
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    //*Preload es para actualizar un objeto el cual lo busca con el identificador id
    const product = await this.productRepository.preload({
      //*identificador para que lo busque en la bd
      id: id,
      //*el resto de propiedades que vienen del dto, lo que hace es que trae todos los valores del objeto y los actualiza
      ...updateProductDto
    })
    if (!product) throw new NotFoundException(`Product with id: ${id} not found`)

    try {
      await this.productRepository.save(product)
      return product
    } catch (error) {
      this.handleDBExceptions(error)
    }
  }

  async remove(id: string) {
    const product = await this.findOne(id)
    await this.productRepository.remove(product)
  }

  //*Este error sirve para manejar cualquier error ya que es de tipo any 
  private handleDBExceptions(error: any) {
    if (error.code === "23505")
      throw new BadRequestException(error.detail)

    this.logger.error(error);
    throw new InternalServerErrorException("unexpected error, please check the logs")

  }
}
