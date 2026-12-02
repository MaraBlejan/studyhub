FROM oven/bun:1.4.5-alpine

ARG USER=dev
ARG UID=1000
ARG GID=1000

RUN apk add --no-cache \
    shadow \
    bash \
    curl \
    git \
    unzip

RUN groupadd -g $GID $USER || true \
    && useradd -u $UID -g $GID -m -s /bin/bash $USER || true

WORKDIR /app

RUN chown -R $UID:$GID /app

COPY entrypoint.sh /usr/local/bin/entrypoint.sh

RUN chmod +x /usr/local/bin/entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/entrypoint.sh

USER $UID:$GID

ENTRYPOINT ["entrypoint.sh"]
CMD ["bash", "-c", "bun run dev --host 0.0.0.0"]
