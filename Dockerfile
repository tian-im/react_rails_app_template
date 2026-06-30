# --- Base image with Ruby + Node + Yarn ---
FROM ruby:4.0.5-alpine AS base

RUN apk add --no-cache \
    postgresql-client \
    nodejs \
    npm \
    yarn \
    tzdata \
    build-base \
    postgresql-dev \
    git \
    yaml-dev

# Create rails user and group
RUN addgroup -g 1000 rails && \
    adduser -u 1000 -G rails -h /app -D rails

# Create bundle directory and app directory and chown to rails user
RUN mkdir -p /usr/local/bundle /app /app/node_modules /app/tmp /app/log /app/public/vite /app/tmp/vite-rails && \
    chown -R rails:rails /usr/local/bundle /app

WORKDIR /app

# --- Development Stage ---
FROM base AS development

USER rails

# Bundle cache path configuration
ENV BUNDLE_PATH="/usr/local/bundle"
ENV BUNDLE_BIN="/usr/local/bundle/bin"
ENV PATH="${BUNDLE_BIN}:${PATH}"

COPY --chown=rails:rails Gemfile Gemfile.lock package.json ./

RUN gem install bundler:4.0.10 && bundle install
RUN yarn install

COPY --chown=rails:rails . .

EXPOSE 3000 5173
ENTRYPOINT ["bin/docker-entrypoint"]
CMD ["bundle", "exec", "foreman", "start", "-f", "Procfile.dev"]

# --- Production Build Stage ---
FROM base AS build

USER rails

ENV BUNDLE_PATH="/usr/local/bundle"
ENV BUNDLE_BIN="/usr/local/bundle/bin"
ENV PATH="${BUNDLE_BIN}:${PATH}"

COPY --chown=rails:rails Gemfile Gemfile.lock package.json ./

RUN gem install bundler:4.0.10 && \
    bundle config set --global without 'development test' && \
    bundle install
RUN yarn install --production=false

COPY --chown=rails:rails . .

# Run compilation of vite assets
ENV RAILS_ENV=production
ENV NODE_ENV=production
RUN bundle exec vite build

# --- Production Final Stage ---
FROM ruby:4.0.5-alpine AS final

RUN apk add --no-cache postgresql-client tzdata

RUN addgroup -g 1000 rails && \
    adduser -u 1000 -G rails -h /app -D rails

WORKDIR /app

COPY --from=build --chown=rails:rails /usr/local/bundle /usr/local/bundle
COPY --from=build --chown=rails:rails /app /app

USER rails

ENV BUNDLE_PATH="/usr/local/bundle"
ENV BUNDLE_BIN="/usr/local/bundle/bin"
ENV PATH="${BUNDLE_BIN}:${PATH}"
ENV RAILS_ENV=production
ENV RAILS_SERVE_STATIC_FILES=true
ENV PORT=3000

EXPOSE 3000
ENTRYPOINT ["bin/docker-entrypoint"]
CMD ["bundle", "exec", "rails", "server", "-b", "0.0.0.0", "-p", "3000"]
