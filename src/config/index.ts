const config = {
  port: process.env.PORT || 8000,
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://postgres:root@localhost:5432/blog_space_db",
};

export default config;
