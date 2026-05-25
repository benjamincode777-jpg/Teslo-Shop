import { BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Product {

    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column("text", { unique: true })
    title: string

    //*de tipo float ya que number no lo soporta typeorm, asi sale como un numero en la bd
    @Column("float", { default: 0 })
    price: number

    @Column("text", { nullable: true })
    description: string

    @Column("text", { unique: true })
    slug: string

    @Column("int", { default: 0 })
    stock: number

    //*para que la columna pueda tener arrays 
    @Column("text", { array: true })
    sizes: string[]

    @Column("text")
    gender: string

    //tags

    @Column("text", { array: true, default: [] })
    tags: string[]
    //iamges

    @BeforeInsert()
    checkSlugInsert() {
        if (!this.slug) {
            this.slug = this.title
        }
        this.slug = this.slug
            .toLowerCase()
            .replaceAll(" ", "_")
            .replaceAll("'", "")
    }

    @BeforeUpdate()
    checkSlugUpdate() {
        this.slug = this.slug
            .toLowerCase()
            .replaceAll(" ", "_")
            .replaceAll("'", "")
    }
}
