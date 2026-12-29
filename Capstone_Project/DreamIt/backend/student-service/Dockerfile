FROM maven:3.9-eclipse-temurin-21-alpine AS build
WORKDIR /app

COPY pom.xml ./
COPY discovery-server/pom.xml discovery-server/pom.xml
COPY api-gateway/pom.xml api-gateway/pom.xml
COPY auth-service/pom.xml auth-service/pom.xml
COPY student-service/pom.xml student-service/pom.xml
COPY company-service/pom.xml company-service/pom.xml
COPY placement-service/pom.xml placement-service/pom.xml
COPY eligibility-service/pom.xml eligibility-service/pom.xml
COPY application-service/pom.xml application-service/pom.xml
COPY notification-service/pom.xml notification-service/pom.xml

COPY student-service/src student-service/src
RUN mvn -pl student-service -am -B --no-transfer-progress -DskipTests package

FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S dreamit && adduser -S dreamit -G dreamit && mkdir -p /data/resumes && chown -R dreamit:dreamit /data
WORKDIR /app
COPY --from=build /app/student-service/target/*.jar app.jar
USER dreamit
EXPOSE 8082
ENTRYPOINT ["java", "-jar", "app.jar"]
