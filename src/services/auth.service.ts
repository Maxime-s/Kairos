import db from "@/lib/db";
import type { CreateUserDto, ConnectUserDto} from "@/dto/auth.dto"

export async function getAllUsers() {
  return db.user.findMany();
}

export async function createUser(id: string, data: CreateUserDto) {
  return db.user.create({
    data: {
      name: data.name,
      surname: data.surname,
      email: data.email,
      password: data.password,
      id
    },
  });
}

export async function connectUser(email: string, password: string, userEmail: string, userPassword: string) {
  const user = await db.user.findUnique({
    where: { email, password },
    include: { category: { select: { email: true, password: true } } },
  });
  if (!user || user.emailId !== userId) return null;
  return user;
}