# frozen_string_literal: true

source "https://rubygems.org"
ruby "4.0.5"

gem "rails", "~> 8.1.3"
gem "pg", "~> 1.1"
gem "puma", ">= 5.0"
gem "vite_rails"
gem "sentry-ruby", "~> 6.6"
gem "sentry-rails", "~> 6.6"
gem "rack-attack", "~> 6.8"
gem "pundit", "~> 2.5"
gem "solid_queue", "~> 1.4"
gem "solid_cache", "~> 1.0"
gem "lograge", "~> 0.14"

group :test do
  gem "simplecov", require: false
end

group :development, :test do
  gem "bullet", "~> 8.1"
  gem "debug", platforms: [:mri, :mingw, :x64_mingw]
  gem "foreman"
  gem "rspec-rails"
  gem "rubocop", "= 1.81.7", require: false
  gem "gitlab-styles", "~> 14.0", require: false
end

group :development do
  gem "brakeman", require: false
  gem "bundler-audit", "~> 0.9", require: false
  gem "web-console"
end
