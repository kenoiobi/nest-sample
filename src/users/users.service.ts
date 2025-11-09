import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { Repository } from "typeorm";
import { CreateUserDTO } from "./dto/create-user.dto";
import * as bcrypt from "bcrypt";

@Injectable()
export class UsersService {
    // private readonly users = [
    //   {
    //     userId: 1,
    //     username: 'john',
    //     password: 'changeme',
    //   },
    //   {
    //     userId: 2,
    //     username: 'maria',
    //     password: 'guess',
    //   },
    // ];

    constructor(
        @InjectRepository(User)
        private usersRepo: Repository<User>,
    ) {}

    async create(createUserDto: CreateUserDTO): Promise<User> {
        const user = new User();

        console.log("lol");
        console.log(createUserDto.username);
        user.username = createUserDto.username;

        const saltOrRounds = 10;
        const hash = await bcrypt.hash(createUserDto.password, saltOrRounds);
        user.hash = hash;

        return this.usersRepo.save(user);
    }

    async findOne(username: string): Promise<User | undefined> {
        console.log(username);
        return this.usersRepo.findOneBy({
            username: username,
        });
    }
}
