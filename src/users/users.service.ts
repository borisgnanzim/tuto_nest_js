import { Injectable, NotFoundException } from '@nestjs/common';
import type { User } from '../../types/usersType';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
@Injectable()
export class UsersService {

    private users: User[] = [
        { 
            id: 1,
            name: 'John Doe',
            email: 'john.doe@example.com',
            role: 'admin',  
        },
        {
            id: 2,
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            role: 'user',
        },
        {
            id: 3,
            name: 'Bob Johnson',
            email: 'bob.johnson@example.com',
            role: 'user',
        },
        {
            id: 4,
            name: 'Alice Williams',
            email: 'alice.williams@example.com',
            role: 'user',
        },
        {
            id: 5,
            name: 'Charlie Brown',
            email: 'charlie.brown@example.com',
            role: 'user',
        },
    ];
    
    findAll(): User[] {
        return this.users;
    }
    findOne(id: number): User {
        const user = this.users.find(user => user.id === id) as User;
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }
    create(userCreate: CreateUserDto): User {
        const newId = (this.users.length + 1);
        const newUser: User = {
            ...userCreate,
            id: newId,
        }
        this.users.push(newUser);
        return newUser;
    }
    update(id: number , updateUser: UpdateUserDto): User {
        const index = this.users.findIndex((user) => user.id === id);
        if (index === -1) {
            throw new NotFoundException('User not found');
        }
        this.users[index] = { ...updateUser, id };
        return this.users[index];
    }
    delete(id: number): string {
        this.users = this.users.filter(user => user.id !== id);
        
        return 'User deleted successfully';
    }
}
