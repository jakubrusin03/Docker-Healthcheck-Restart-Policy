FROM node:20-alpine
WORKDIR /app

COPY app.js .

COPY . . 

EXPOSE 8081

RUN adduser -D appuser
USER appuser

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://localhost:8081/health || exit 1
CMD ["node", "app.js"]

