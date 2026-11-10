
FROM jenkins/jenkins:lts-jdk21
USER root
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        fontconfig \
        awscli \
        wget \
        docker.io \
        jq \
        curl \
        ca-certificates \
    && rm -rf /var/lib/apt/lists/*

RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        libnspr4 \
        libnss3 \
        libatk1.0-0 \
        libatk-bridge2.0-0 \
        libatspi2.0-0 \
        libx11-6 \
        libx11-xcb1 \
        libxcb1 \
        libxcomposite1 \
        libxdamage1 \
        libxext6 \
        libxfixes3 \
        libxrandr2 \
        libgbm1 \
        libasound2 \
        libxkbcommon0 \
        libpango-1.0-0 \
        libcairo2 \
        libcups2 \
        libdbus-1-3 \
        libglib2.0-0 \
        libdrm2 \
        libexpat1 \
        libfontconfig1 \
        libfreetype6 \
        libgcc-s1 \
        libstdc++6 \
        libuuid1 \
        libxshmfence1 \
        fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

RUN curl -LO \
    "https://dl.k8s.io/release/$(curl -Ls https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"

RUN mv kubectl /usr/local/bin/kubectl
RUN chmod +x /usr/local/bin/kubectl

# ==========================================
# 5. Install Docker Compose
# ==========================================
RUN curl -L \
    "https://github.com/docker/compose/releases/download/v2.29.2/docker-compose-$(uname -s)-$(uname -m)" \
    -o /usr/local/bin/docker-compose

RUN chmod +x /usr/local/bin/docker-compose

# ==========================================
# 6. Configure Jenkins User
# ==========================================
RUN usermod -u 1001 jenkins && \
    groupmod -g 1001 jenkins

RUN groupmod -g 988 docker && \
    usermod -aG docker jenkins

USER jenkins
