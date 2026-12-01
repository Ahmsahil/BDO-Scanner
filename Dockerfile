FROM eclipse-temurin:21-jdk
WORKDIR /app
COPY Server.java .
RUN javac -encoding UTF-8 Server.java
ENV BDO_UPLOADS=/app/uploads
ENV BDO_WEBSITE=/app/website
CMD ["java", "-cp", ".", "Server"]
