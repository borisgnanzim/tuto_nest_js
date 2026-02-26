import { SetMetadata } from "@nestjs/common";

export const Roles_Key = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(Roles_Key, roles);

export enum Role {
    ADMIN = 'admin',
    USER = 'user',
}

export const Userapp = (...args: string[]) => SetMetadata('userapp', args);