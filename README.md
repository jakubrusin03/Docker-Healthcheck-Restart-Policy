# Docker Healthcheck + Restart Policy

W tym labie przeboiłem czym jest Healtcheck + Restart Policy
Dodałem HEALTCHECK do Dockerfile i restart: on-failure

+ Aplikacja Node.js z dwoma endpointami

## Stack
- Node.js
- Docker
- Docker Compose

## Endpointy aplikacji
| Endpoint | Co robi |
|---|---|
| `/` | Zwraca "hello" |
| `/health` | Zwraca status: 'ok', message: 'Service is healthy' |

## Uruchomienie
```bash
docker compose up -d
```

## Jak działa HEALTHCHECK
HEALTHCHECK sprawdza na podstawie komendy ktora napisalimy, czy aplikacja dziala poprawnie
Nie sprawdza czy kontener sam w sobie zyje, to robi Docker
Wniosek jest taki, że sprawdza czy aplikacja ODPOWIADA POPRAWNIE 

## Stany kontenera
Stany konetera:
starting --> kontener startuje
healthy --> aplikacja odpowiada poprawnie
unhealthy --> aplikacja nie odpowiada na komende z HEALTCHECK
restarting --> docker restartuje kontener
starting --> cykl zaczyna sie od nowa
## Czego się nauczyłem

- Czym są stany kontenera
- Jak kontener ma stan unhealthy, kontener może działać, aplikacja rownież, ale HEALTCHECK zwrócił kod wyjscia 1 
- Samo unhealthy nie restartuje kontenera w czystym Dockerze
- restart: on-failure restartuje tylko gry process pada z błedem

## Błędy które napotkałem
| Problem | Rozwiązanie |
|---|---|
| `-q0-` zamiast `-qO-` | Banalny bład, lecz sprawił mi dużo problemów | 
| `localhost` w Alpine | Z tym problemem walczyłem dosyć sporo, miałem złe ustawione ip w docker-compose.yml | 
| `useradd` w Alpine | W alpine ta komenda nie istnieje za to jest adduser |
