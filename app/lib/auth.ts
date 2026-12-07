'use server' 

import { db } from '@/db'
import { usersTable } from '@/db/schema'
import { compare, hash } from 'bcryptjs' 
import { eq } from 'drizzle-orm'
import { cookies, headers } from 'next/headers' 
import { redirect } from 'next/navigation'


export async function register(form: FormData) { 
const loginValue = form.get("login");
  const passwordValue = form.get("password");

  if (
    typeof loginValue !== "string" ||
    typeof passwordValue !== "string"
  ) {
    redirect("/register?error=invalid");
  }

  const login = loginValue.trim();
  const password = passwordValue;

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login) ||
    password.length < 8
  ) {
    redirect("/register?error=invalid");
  }

  if (new TextEncoder().encode(password).length > 72) {
    redirect("/register?error=long");
  }

  const passwordHash = await hash(password, 10);

  const createdUsers = await db
    .insert(usersTable)
    .values({
      login,
      password: passwordHash,
    })
    .onConflictDoNothing({ target: usersTable.login })
    .returning({ id: usersTable.id });

  if (createdUsers.length === 0) {
    redirect("/register?error=taken");
  }

  redirect("/login");
}

export async function login(form: FormData) { 
const login = String(form.get('login')) 
const password = String(form.get('password')) 
const users = await db.select().from(usersTable)
    .where(eq(usersTable.login, login)) 
const loggedIn = users.length > 0
? await compare(password, users[0].password)
: false 
if (loggedIn) { 
const secret = process.env.SECRET 
const signature = await hash(secret + login, 10) 
const cookieStore = await cookies()
    cookieStore.set('session', `${login};${signature}`)
  }
redirect((await headers()).get('referer') ?? '/') 
}

export async function getCurrentUser() { 
const session = (await cookies()).get('session')?.value 
if (!session) return null 
const i = session.lastIndexOf(';') 
const login = session.slice(0, i) 
const signature = session.slice(i + 1) 
const valid = await compare(
    process.env.SECRET + login, signature) 
return valid ? login : null 
} 
export async function logout() {
  (await cookies()).delete('session') 
redirect('/') 
}
