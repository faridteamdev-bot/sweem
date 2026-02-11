-- داده‌های اولیه سوییم

-- ادمین پیش‌فرض با رمز عبور هش‌شده (admin123)
INSERT INTO users (phone, name, email, password_hash, role, avatar_url) VALUES
('09123456789', 'مدیر سیستم', 'admin@sweem.ir', '$2a$10$rQnM1.K8rVmGJf3AHqG9e.2vKZ7YBM5qBqXPnP8M7tPGX5ywDWvey', 'admin', '/placeholder.svg?height=100&width=100'),
('09129876543', 'علی رضایی', 'ali@sweem.ir', '$2a$10$rQnM1.K8rVmGJf3AHqG9e.2vKZ7YBM5qBqXPnP8M7tPGX5ywDWvey', 'user', '/placeholder.svg?height=100&width=100'),
('09121234567', 'سارا احمدی', 'sara@sweem.ir', '$2a$10$rQnM1.K8rVmGJf3AHqG9e.2vKZ7YBM5qBqXPnP8M7tPGX5ywDWvey', 'user', '/placeholder.svg?height=100&width=100');

-- دسته‌بندی محصولات - added count
INSERT INTO product_categories (name, slug, description, icon, count) VALUES
('عینک شنا', 'swimming-goggles', 'انواع عینک شنای حرفه‌ای', 'Goggles', 5),
('کلاه شنا', 'swim-caps', 'کلاه‌های شنای سیلیکونی و لاتکس', 'Cap', 3),
('لباس شنا', 'swimwear', 'لباس‌های شنای مسابقه‌ای و تمرینی', 'Shirt', 4),
('تجهیزات تمرینی', 'training-equipment', 'وسایل کمکی تمرینی', 'Dumbbell', 6),
('لوازم جانبی', 'accessories', 'حوله، کیف و سایر لوازم', 'Bag', 5);

-- محصولات نمونه - added all required fields
INSERT INTO products (category_id, category, name, slug, description, price, discount_price, discount_percentage, image_url, stock, stock_quantity, brand, features, rating, reviews_count) VALUES
(1, 'عینک شنا', 'عینک شنا Speedo Fastskin', 'speedo-fastskin-goggles', 'عینک شنای حرفه‌ای با لنز ضد مه', 1500000, 1200000, 20, '/professional-swimming-goggles.jpg', 25, 25, 'Speedo', '["لنز ضد مه", "محافظت UV", "طراحی هیدرودینامیک"]', 4.8, 124),
(2, 'کلاه شنا', 'کلاه سیلیکونی Arena', 'arena-silicone-cap', 'کلاه شنای سیلیکونی با کیفیت بالا', 350000, NULL, 0, '/silicone-swim-cap.jpg', 50, 50, 'Arena', '["سیلیکون مرغوب", "ضد حساسیت", "الاستیسیته عالی"]', 4.5, 89),
(3, 'لباس شنا', 'مایو مسابقه‌ای مردانه', 'competition-swimsuit-men', 'مایو مسابقه‌ای FINA تایید شده', 2500000, 2200000, 12, '/mens-racing-swimsuit.jpg', 15, 15, 'Speedo', '["تایید FINA", "کاهش مقاومت آب", "جنس Endurance+"]', 4.9, 56),
(4, 'تجهیزات تمرینی', 'پدل دست تمرینی', 'training-hand-paddles', 'پدل دست برای تقویت عضلات', 450000, NULL, 0, '/swimming-hand-paddles.jpg', 30, 30, 'Finis', '["تقویت عضلات", "طراحی ارگونومیک", "بند قابل تنظیم"]', 4.6, 78);

-- شناگران نمونه - added all required fields
INSERT INTO swimmers (user_id, name, full_name, name_en, age, gender, height, weight, avatar_url, image_url, bio, specialty, club, coach, city, achievements, national_rank, gold_medals, silver_medals, bronze_medals, best_record, competitions_count, status) VALUES
(2, 'علی رضایی', 'علی رضایی', 'Ali Rezaei', 24, 'male', 185.5, 78.2, '/male-swimmer.jpg', '/male-swimmer.jpg', 'قهرمان شنای آزاد کشور', 'شنای آزاد', 'باشگاه آزادی', 'محمد کریمی', 'تهران', 'مدال طلای آسیا 2023، رکورددار ملی 100 متر', 1, 5, 3, 2, '00:48.32', 45, 'active'),
(3, 'سارا احمدی', 'سارا احمدی', 'Sara Ahmadi', 22, 'female', 172.0, 62.5, '/female-swimmer.jpg', '/female-swimmer.jpg', 'شناگر تیم ملی ایران', 'شنای پروانه', 'باشگاه شهید بهشتی', 'فاطمه نوری', 'تهران', 'مدال نقره آسیا 2023، مدال برنز جهان 2022', 2, 3, 4, 2, '00:58.23', 38, 'active'),
(NULL, 'محمد حسینی', 'محمد حسینی', 'Mohammad Hosseini', 26, 'male', 182.0, 75.0, '/professional-swimmer-male.jpg', '/professional-swimmer-male.jpg', 'رکورددار ملی پشت', 'شنای پشت', 'باشگاه آزادی', 'رضا امیری', 'اصفهان', 'رکورددار ملی 200 متر پشت', 3, 2, 2, 3, '00:54.12', 32, 'active'),
(NULL, 'زهرا کاظمی', 'زهرا کاظمی', 'Zahra Kazemi', 21, 'female', 168.5, 58.0, '/female-athlete-swimming.jpg', '/female-athlete-swimming.jpg', 'شناگر جوان امیدوار', 'شنای قورباغه', 'باشگاه انقلاب', 'مریم صالحی', 'شیراز', 'قهرمان جوانان آسیا', 5, 1, 2, 1, '01:08.34', 28, 'active');

-- رکوردهای شخصی - added event_name, time
INSERT INTO swimmer_records (swimmer_id, event_type, event_name, time_record, time, location, date, is_best) VALUES
(1, '50m freestyle', '۵۰ متر آزاد', '00:22.15', '00:22.15', 'تهران', '2024-03-15', true),
(1, '100m freestyle', '۱۰۰ متر آزاد', '00:48.32', '00:48.32', 'دبی', '2024-02-20', true),
(1, '200m freestyle', '۲۰۰ متر آزاد', '01:45.67', '01:45.67', 'تهران', '2024-01-10', false),
(2, '50m butterfly', '۵۰ متر پروانه', '00:26.45', '00:26.45', 'تهران', '2024-03-10', true),
(2, '100m butterfly', '۱۰۰ متر پروانه', '00:58.23', '00:58.23', 'کویت', '2024-02-15', true),
(3, '100m backstroke', '۱۰۰ متر پشت', '00:54.12', '00:54.12', 'تهران', '2024-03-01', true),
(3, '200m backstroke', '۲۰۰ متر پشت', '01:58.76', '01:58.76', 'دبی', '2024-02-25', true),
(4, '100m breaststroke', '۱۰۰ متر قورباغه', '01:08.34', '01:08.34', 'تهران', '2024-03-05', true);

-- عکس‌های شناگران - added image_url
INSERT INTO swimmer_photos (swimmer_id, photo_url, image_url, caption) VALUES
(1, '/male-athlete-swimming.jpg', '/male-athlete-swimming.jpg', 'تمرین برای مسابقات آسیایی'),
(1, '/professional-swimmer-male.jpg', '/professional-swimmer-male.jpg', 'مدال طلای آسیا 2023'),
(2, '/female-athlete-swimming.jpg', '/female-athlete-swimming.jpg', 'آماده‌سازی برای المپیک'),
(2, '/professional-swimmer-female.jpg', '/professional-swimmer-female.jpg', 'مسابقات جهانی');

-- اخبار - added excerpt, published_date, tags, comments_count
INSERT INTO news (title, slug, summary, excerpt, content, image_url, author, category, tags, views, likes, comments_count, published_date) VALUES
('قهرمانی تیم ملی در مسابقات آسیایی', 'national-team-asia-championship', 'تیم ملی شنای ایران با کسب 5 مدال طلا قهرمان آسیا شد', 'تیم ملی شنای ایران با کسب 5 مدال طلا قهرمان آسیا شد', 
'تیم ملی شنای ایران در مسابقات آسیایی که در دبی برگزار شد، توانست با کسب 5 مدال طلا، 3 مدال نقره و 2 مدال برنز عنوان قهرمانی را به دست آورد. این بهترین عملکرد تیم ملی در 10 سال اخیر بوده است.

شناگران ایرانی با تلاش و پشتکار فراوان توانستند رکوردهای جدیدی را به ثبت برسانند و افتخارات بزرگی را برای کشورمان کسب کنند.', 
'/male-athlete-swimming.jpg', 'احمد محمدی', 'مسابقات', '["تیم ملی", "آسیا", "مدال طلا"]', 1250, 85, 23, CURRENT_TIMESTAMP),

('رکوردشکنی علی رضایی در 100 متر آزاد', 'ali-rezaei-record-100m', 'علی رضایی رکورد ملی 100 متر آزاد را شکست', 'علی رضایی رکورد ملی 100 متر آزاد را شکست', 
'علی رضایی شناگر تیم ملی ایران در مسابقات بین‌المللی تهران توانست با ثبت زمان 48.32 ثانیه رکورد ملی 100 متر آزاد را بشکند. این رکورد قبلی متعلق به خودش بود که سال گذشته ثبت شده بود.

این موفقیت نشان‌دهنده پیشرفت چشمگیر شناگران ایرانی در سطح بین‌المللی است.', 
'/male-swimmer.jpg', 'مریم حسینی', 'اخبار ملی', '["رکورد", "علی رضایی", "100 متر"]', 2100, 156, 45, CURRENT_TIMESTAMP),

('برگزاری اردوی تیم ملی در ترکیه', 'national-team-training-turkey', 'تیم ملی برای آماده‌سازی المپیک به ترکیه اعزام شد', 'تیم ملی برای آماده‌سازی المپیک به ترکیه اعزام شد', 
'تیم ملی شنای ایران برای آماده‌سازی بازی‌های المپیک پاریس 2024 به اردوی تمرینی در ترکیه اعزام شد. این اردو 20 روزه با حضور بهترین شناگران کشور برگزار می‌شود.

مربیان تیم ملی امیدوارند با این اردو، شناگران آمادگی لازم را برای کسب مدال در المپیک به دست آورند.', 
'/female-athlete-swimming.jpg', 'سعید رضایی', 'اخبار بین‌المللی', '["اردو", "ترکیه", "المپیک"]', 890, 67, 12, CURRENT_TIMESTAMP);

-- مسابقات - added category, participants_count
INSERT INTO competitions (title, slug, description, location, category, start_date, end_date, image_url, status, level, type, gender, max_participants, participants_count, registration_deadline) VALUES
('مسابقات قهرمانی کشور', 'national-championship-2024', 'مسابقات قهرمانی شنای کشور 1403', 'استخر آزادی تهران', 'ملی', '2024-06-15', '2024-06-18', '/male-athlete-swimming.jpg', 'upcoming', 'ملی', 'همه رشته‌ها', 'مختلط', 200, 156, '2024-06-01'),

('جام بین‌المللی فجر', 'fajr-international-cup', 'جام بین‌المللی شنا به مناسبت دهه فجر', 'استخر شهید بهشتی تهران', 'بین‌المللی', '2024-02-11', '2024-02-13', '/female-athlete-swimming.jpg', 'completed', 'بین‌المللی', 'آزاد', 'مختلط', 150, 142, '2024-02-01'),

('مسابقات باشگاه‌های تهران', 'tehran-clubs-championship', 'مسابقات شنای باشگاه‌های استان تهران', 'استخر انقلاب', 'استانی', '2024-05-10', '2024-05-12', '/professional-swimmer-male.jpg', 'upcoming', 'استانی', 'همه رشته‌ها', 'مختلط', 100, 78, '2024-05-01');

-- نتایج مسابقات - added swimmer_name, gender, age_category, club, event, time
INSERT INTO competition_results (competition_id, swimmer_id, swimmer_name, event_type, event, gender, age_category, club, rank, time_record, time, points, medal) VALUES
(2, 1, 'علی رضایی', '100m freestyle', '۱۰۰ متر آزاد', 'male', 'senior', 'باشگاه آزادی', 1, '00:48.32', '00:48.32', 950.5, 'gold'),
(2, 3, 'محمد حسینی', '100m backstroke', '۱۰۰ متر پشت', 'male', 'senior', 'باشگاه آزادی', 2, '00:54.45', '00:54.45', 890.2, 'silver'),
(2, 2, 'سارا احمدی', '100m butterfly', '۱۰۰ متر پروانه', 'female', 'senior', 'باشگاه شهید بهشتی', 1, '00:58.23', '00:58.23', 920.8, 'gold'),
(2, 4, 'زهرا کاظمی', '100m breaststroke', '۱۰۰ متر قورباغه', 'female', 'junior', 'باشگاه انقلاب', 3, '01:08.56', '01:08.56', 780.3, 'bronze');

-- اسپانسرها
INSERT INTO sponsors (name, logo_url, website, description, type, swimmer_id, active) VALUES
('بانک ملی', '/placeholder.svg?height=100&width=100', 'https://bmi.ir', 'حامی اصلی تیم ملی', 'طلایی', NULL, true),
('شرکت پارس خودرو', '/placeholder.svg?height=100&width=100', 'https://parskhodro.com', 'حامی شناگران', 'نقره‌ای', 1, true),
('شرکت دارو پخش', '/placeholder.svg?height=100&width=100', 'https://daroupakhsh.com', 'حامی سلامت ورزشکاران', 'برنزی', 2, true);

-- رویدادهای تایم‌لاین - added status, participants_count
INSERT INTO timeline_events (title, description, event_date, event_type, status, location, image_url, participants_count, related_competition_id) VALUES
('مسابقات قهرمانی کشور 1403', 'برگزاری مسابقات قهرمانی شنای کشور', '2024-06-15', 'competition', 'upcoming', 'تهران', '/male-athlete-swimming.jpg', 200, 1),
('اردوی تیم ملی', 'اردوی آماده‌سازی تیم ملی برای المپیک', '2024-04-01', 'training', 'completed', 'ترکیه', '/female-athlete-swimming.jpg', 25, NULL),
('جام بین‌المللی فجر', 'مسابقات بین‌المللی به مناسبت دهه فجر', '2024-02-11', 'competition', 'completed', 'تهران', '/professional-swimmer-male.jpg', 150, 2),
('سمینار مربیگری', 'برگزاری سمینار بین‌المللی مربیگری شنا', '2024-03-20', 'event', 'completed', 'تهران', '/placeholder.svg?height=400&width=400', 80, NULL);
