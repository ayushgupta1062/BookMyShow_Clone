# Use Maven to build
FROM maven:3.9.6-eclipse-temurin-21 AS build

WORKDIR /app

COPY . .

RUN mvn clean package -DskipTests

# Run stage
FROM eclipse-temurin:21-jre-jammy

WORKDIR /app

COPY --from=build /app/target/bms-0.0.1-SNAPSHOT.jar app.jar

USER 10001:10001
EXPOSE 8080

CMD ["java", "-XX:MaxRAMPercentage=60", "-Duser.timezone=Asia/Kolkata", "-jar", "app.jar"]
