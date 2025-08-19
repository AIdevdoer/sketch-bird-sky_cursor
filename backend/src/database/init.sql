-- 创建用户表
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    bird_count INTEGER DEFAULT 0,
    total_likes INTEGER DEFAULT 0
);

-- 创建鸟表
CREATE TABLE IF NOT EXISTS birds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    original_sketch JSONB NOT NULL,
    position JSONB NOT NULL,
    velocity JSONB NOT NULL,
    likes INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_leader BOOLEAN DEFAULT FALSE,
    flock_group VARCHAR(50),
    behavior_state JSONB DEFAULT '{"mode": "individual", "neighbors": [], "influence": 1}'::jsonb
);

-- 创建点赞表
CREATE TABLE IF NOT EXISTS likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    bird_id UUID NOT NULL REFERENCES birds(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, bird_id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_birds_user_id ON birds(user_id);
CREATE INDEX IF NOT EXISTS idx_birds_created_at ON birds(created_at);
CREATE INDEX IF NOT EXISTS idx_birds_is_leader ON birds(is_leader);
CREATE INDEX IF NOT EXISTS idx_likes_user_id ON likes(user_id);
CREATE INDEX IF NOT EXISTS idx_likes_bird_id ON likes(bird_id);

-- 创建触发器函数来更新用户的鸟数量
CREATE OR REPLACE FUNCTION update_user_bird_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE users SET bird_count = bird_count + 1 WHERE id = NEW.user_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE users SET bird_count = bird_count - 1 WHERE id = OLD.user_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- 创建触发器
DROP TRIGGER IF EXISTS trigger_update_user_bird_count ON birds;
CREATE TRIGGER trigger_update_user_bird_count
    AFTER INSERT OR DELETE ON birds
    FOR EACH ROW
    EXECUTE FUNCTION update_user_bird_count();

-- 创建触发器函数来更新用户的点赞总数
CREATE OR REPLACE FUNCTION update_user_total_likes()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE users SET total_likes = total_likes + 1 WHERE id = (
            SELECT user_id FROM birds WHERE id = NEW.bird_id
        );
        UPDATE birds SET likes = likes + 1 WHERE id = NEW.bird_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE users SET total_likes = total_likes - 1 WHERE id = (
            SELECT user_id FROM birds WHERE id = OLD.bird_id
        );
        UPDATE birds SET likes = likes - 1 WHERE id = OLD.bird_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- 创建触发器
DROP TRIGGER IF EXISTS trigger_update_user_total_likes ON likes;
CREATE TRIGGER trigger_update_user_total_likes
    AFTER INSERT OR DELETE ON likes
    FOR EACH ROW
    EXECUTE FUNCTION update_user_total_likes();
