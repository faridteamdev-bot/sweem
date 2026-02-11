-- سوییم - ساختار دیتابیس
-- حذف جداول قدیمی در صورت وجود
DROP TABLE IF EXISTS followers CASCADE;
DROP TABLE IF EXISTS competition_results CASCADE;
DROP TABLE IF EXISTS competition_registrations CASCADE;
DROP TABLE IF EXISTS competitions CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS product_categories CASCADE;
DROP TABLE IF EXISTS news CASCADE;
DROP TABLE IF EXISTS swimmer_photos CASCADE;
DROP TABLE IF EXISTS swimmer_records CASCADE;
DROP TABLE IF EXISTS swimmers CASCADE;
DROP TABLE IF EXISTS otp_codes CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS sponsors CASCADE;
DROP TABLE IF EXISTS timeline_events CASCADE;

-- جدول کاربران
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  phone VARCHAR(15) UNIQUE NOT NULL,
  name VARCHAR(100),
  email VARCHAR(100),
  password_hash TEXT,
  role VARCHAR(20) DEFAULT 'user',
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول کدهای OTP
CREATE TABLE otp_codes (
  id SERIAL PRIMARY KEY,
  phone VARCHAR(15) NOT NULL,
  code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول شناگران - added gold_medals, silver_medals, bronze_medals, national_rank, city, best_record, competitions_count, image_url, full_name columns
CREATE TABLE swimmers (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  name VARCHAR(100) NOT NULL,
  full_name VARCHAR(100),
  name_en VARCHAR(100),
  age INTEGER,
  gender VARCHAR(10),
  height DECIMAL(5,2),
  weight DECIMAL(5,2),
  avatar_url TEXT,
  image_url TEXT,
  bio TEXT,
  specialty VARCHAR(50),
  club VARCHAR(100),
  coach VARCHAR(100),
  city VARCHAR(100) DEFAULT 'تهران',
  achievements TEXT,
  status VARCHAR(20) DEFAULT 'active',
  national_rank INTEGER,
  gold_medals INTEGER DEFAULT 0,
  silver_medals INTEGER DEFAULT 0,
  bronze_medals INTEGER DEFAULT 0,
  best_record VARCHAR(50),
  competitions_count INTEGER DEFAULT 0,
  followers_count INTEGER DEFAULT 0,
  following_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول رکوردهای شخصی شناگران - added event_name, time columns
CREATE TABLE swimmer_records (
  id SERIAL PRIMARY KEY,
  swimmer_id INTEGER REFERENCES swimmers(id) ON DELETE CASCADE,
  event_type VARCHAR(50) NOT NULL,
  event_name VARCHAR(100),
  time_record VARCHAR(20) NOT NULL,
  time VARCHAR(20),
  location VARCHAR(100),
  date DATE,
  is_best BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول عکس‌های شناگران
CREATE TABLE swimmer_photos (
  id SERIAL PRIMARY KEY,
  swimmer_id INTEGER REFERENCES swimmers(id) ON DELETE CASCADE,
  photo_url TEXT NOT NULL,
  image_url TEXT,
  caption TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول دنبال کنندگان
CREATE TABLE followers (
  id SERIAL PRIMARY KEY,
  follower_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  following_swimmer_id INTEGER REFERENCES swimmers(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(follower_id, following_swimmer_id)
);

-- جدول اخبار - added excerpt, published_date, tags, comments_count
CREATE TABLE news (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(250) UNIQUE NOT NULL,
  summary TEXT,
  excerpt TEXT,
  content TEXT NOT NULL,
  image_url TEXT,
  author VARCHAR(100),
  category VARCHAR(50),
  tags TEXT,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  published BOOLEAN DEFAULT TRUE,
  published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  published_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول دسته‌بندی محصولات - added count
CREATE TABLE product_categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(120) UNIQUE NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول محصولات - added category, discount_percentage, stock_quantity, reviews_count
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  category_id INTEGER REFERENCES product_categories(id) ON DELETE SET NULL,
  category VARCHAR(100),
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(180) UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  discount_price DECIMAL(10,2),
  discount_percentage INTEGER DEFAULT 0,
  image_url TEXT,
  images TEXT,
  stock INTEGER DEFAULT 0,
  stock_quantity INTEGER DEFAULT 0,
  brand VARCHAR(100),
  features TEXT,
  specifications TEXT,
  rating DECIMAL(2,1) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  sold INTEGER DEFAULT 0,
  in_stock BOOLEAN DEFAULT TRUE,
  published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول سفارشات
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  shipping_address TEXT,
  shipping_phone VARCHAR(15),
  shipping_name VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول آیتم‌های سفارش
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
  product_name VARCHAR(150) NOT NULL,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول مسابقات - added participants_count
CREATE TABLE competitions (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(250) UNIQUE NOT NULL,
  description TEXT,
  location VARCHAR(150),
  category VARCHAR(100),
  date DATE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  image_url TEXT,
  status VARCHAR(20) DEFAULT 'upcoming',
  level VARCHAR(50),
  type VARCHAR(50),
  gender VARCHAR(20),
  max_participants INTEGER,
  participants INTEGER DEFAULT 0,
  participants_count INTEGER DEFAULT 0,
  registration_deadline DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول ثبت‌نام مسابقات
CREATE TABLE competition_registrations (
  id SERIAL PRIMARY KEY,
  competition_id INTEGER REFERENCES competitions(id) ON DELETE CASCADE,
  swimmer_id INTEGER REFERENCES swimmers(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'registered',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(competition_id, swimmer_id)
);

-- جدول نتایج مسابقات - added gender, age_category, club, event, time
CREATE TABLE competition_results (
  id SERIAL PRIMARY KEY,
  competition_id INTEGER REFERENCES competitions(id) ON DELETE CASCADE,
  swimmer_id INTEGER REFERENCES swimmers(id) ON DELETE CASCADE,
  swimmer_name VARCHAR(100),
  event_type VARCHAR(50) NOT NULL,
  event VARCHAR(100),
  gender VARCHAR(20),
  age_category VARCHAR(50),
  club VARCHAR(100),
  rank INTEGER,
  time_record VARCHAR(20),
  time VARCHAR(20),
  points DECIMAL(6,2),
  medal VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول اسپانسرها
CREATE TABLE sponsors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  logo_url TEXT,
  website VARCHAR(200),
  description TEXT,
  type VARCHAR(50),
  swimmer_id INTEGER REFERENCES swimmers(id) ON DELETE SET NULL,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول تایم‌لاین رویدادها - added status, participants_count
CREATE TABLE timeline_events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  event_type VARCHAR(50),
  status VARCHAR(20) DEFAULT 'upcoming',
  location VARCHAR(150),
  image_url TEXT,
  participants_count INTEGER DEFAULT 0,
  related_competition_id INTEGER REFERENCES competitions(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ایندکس‌ها برای بهبود عملکرد
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_swimmers_user_id ON swimmers(user_id);
CREATE INDEX idx_swimmer_records_swimmer_id ON swimmer_records(swimmer_id);
CREATE INDEX idx_news_slug ON news(slug);
CREATE INDEX idx_news_published ON news(published);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_competitions_slug ON competitions(slug);
CREATE INDEX idx_competitions_status ON competitions(status);
CREATE INDEX idx_followers_follower_id ON followers(follower_id);
CREATE INDEX idx_followers_following_swimmer_id ON followers(following_swimmer_id);
