FROM mysql:latest

COPY ./devMeetings.sql /docker-entrypoint-initdb.d/

# docker run --name ENTER_NAME_HERE-db -d -e MYSQL_ALLOW_EMPTY_PASSWORD=1 -e MYSQL_DATABASE=ENTER_DB_NAME -e MYSQL_TCP_PORT=3306 -p 3308:3306 yardens/weezer-db:1.0.0
