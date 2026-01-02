FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache libc6-compat python3 make g++ git bash findutils

# Menos barulho do npm
ENV NPM_CONFIG_FUND=false
ENV NPM_CONFIG_AUDIT=false
ENV NPM_CONFIG_UPDATE_NOTIFIER=false
ENV npm_config_loglevel=warn

# Variáveis do Expo
ENV NODE_ENV=development
ENV EXPO_NO_DOTENV=1
ENV BROWSER=none
ENV WATCHMAN_DISABLE=1
ENV EXPO_NO_GIT_STATUS=1
ENV FORCE_COLOR=1
ENV TERM=xterm-256color

COPY . .
COPY entrypoint.sh /usr/local/bin/entrypoint.sh

RUN chmod -R 777 /app && chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 19000 19001 19002 8081 19006

USER root
CMD ["/usr/local/bin/entrypoint.sh"]
