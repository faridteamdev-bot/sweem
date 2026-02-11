"use server"

import { sql } from "@/lib/db"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"

// ثبت نام کاربر جدید با رمز عبور
export async function registerUser(phone: string, password: string, name: string) {
  try {
    // بررسی وجود کاربر
    const existingUser = await sql`
      SELECT * FROM users WHERE phone = ${phone}
    `

    if (existingUser.length > 0) {
      return { success: false, message: "این شماره قبلاً ثبت شده است" }
    }

    // هش کردن رمز عبور
    const passwordHash = await bcrypt.hash(password, 10)

    // ایجاد کاربر جدید
    const newUser = await sql`
      INSERT INTO users (phone, name, password_hash, role)
      VALUES (${phone}, ${name}, ${passwordHash}, 'user')
      RETURNING *
    `

    // ایجاد session
    const cookieStore = await cookies()
    cookieStore.set("user_id", newUser[0].id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: "/",
    })
    cookieStore.set("user_phone", newUser[0].phone, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    })

    return { success: true, message: "ثبت نام موفقیت‌آمیز بود", user: newUser[0] }
  } catch (error) {
    console.error("[v0] Register error:", error)
    return { success: false, message: "خطا در ثبت نام" }
  }
}

// ورود کاربر با شماره و رمز عبور
export async function loginUser(phone: string, password: string) {
  try {
    // یافتن کاربر
    const user = await sql`
      SELECT * FROM users WHERE phone = ${phone}
    `

    if (user.length === 0) {
      return { success: false, message: "شماره موبایل یا رمز عبور اشتباه است" }
    }

    // بررسی رمز عبور
    const isPasswordValid = await bcrypt.compare(password, user[0].password_hash)

    if (!isPasswordValid) {
      return { success: false, message: "شماره موبایل یا رمز عبور اشتباه است" }
    }

    // ایجاد session
    const cookieStore = await cookies()
    cookieStore.set("user_id", user[0].id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: "/",
    })
    cookieStore.set("user_phone", user[0].phone, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    })

    return { success: true, message: "ورود موفقیت‌آمیز", user: user[0] }
  } catch (error) {
    console.error("[v0] Login error:", error)
    return { success: false, message: "خطا در ورود" }
  }
}

// ورود مدیر با ایمیل و رمز عبور
export async function loginAdmin(email: string, password: string) {
  try {
    // یافتن کاربر مدیر
    const user = await sql`
      SELECT * FROM users WHERE email = ${email} AND role = 'admin'
    `

    if (user.length === 0) {
      return { success: false, message: "ایمیل یا رمز عبور اشتباه است" }
    }

    // بررسی رمز عبور
    const isPasswordValid = await bcrypt.compare(password, user[0].password_hash)

    if (!isPasswordValid) {
      return { success: false, message: "ایمیل یا رمز عبور اشتباه است" }
    }

    // ایجاد session
    const cookieStore = await cookies()
    cookieStore.set("admin_id", user[0].id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })
    cookieStore.set("admin_email", user[0].email, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    })

    return { success: true, message: "ورود موفقیت‌آمیز", user: user[0] }
  } catch (error) {
    console.error("[v0] Admin login error:", error)
    return { success: false, message: "خطا در ورود" }
  }
}

// خروج از حساب
export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete("user_id")
  cookieStore.delete("user_phone")
  cookieStore.delete("admin_id")
  cookieStore.delete("admin_email")
  redirect("/auth")
}

// دریافت کاربر فعلی
export async function getCurrentUser() {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("user_id")?.value

    if (!userId) {
      return null
    }

    const result = await sql`
      SELECT id, phone, name, email, role, avatar_url, bio, created_at
      FROM users WHERE id = ${userId}
    `

    return result[0] || null
  } catch (error) {
    console.error("[v0] Get current user error:", error)
    return null
  }
}

// بررسی ادمین بودن
export async function isAdmin() {
  try {
    const cookieStore = await cookies()
    const adminId = cookieStore.get("admin_id")?.value

    if (!adminId) {
      return false
    }

    const result = await sql`
      SELECT role FROM users WHERE id = ${adminId} AND role = 'admin'
    `

    return result.length > 0
  } catch (error) {
    console.error("[v0] Check admin error:", error)
    return false
  }
}
