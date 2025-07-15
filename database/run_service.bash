docker build -t music_streaming-database .
docker run --name music_streaming-database --rm \
    -p 5432:5432 -e POSTGRES_PASSWORD=mypassword \
    -v postgres-data:/var/lib/postgresql/data music_streaming-database

# docker exec -it music_streaming-database psql -U postgres