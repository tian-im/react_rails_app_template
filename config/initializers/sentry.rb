# frozen_string_literal: true

return unless ENV["SENTRY_DSN"]

Sentry.init do |config|
  config.dsn = ENV.fetch("SENTRY_DSN")
  config.breadcrumbs_logger = [:active_support_logger, :http_logger]

  # Set traces_sample_rate to 1.0 to capture 100%
  # of transactions for tracing. Lower in production
  # to reduce volume.
  config.traces_sample_rate = ENV.fetch("SENTRY_TRACES_SAMPLE_RATE", "0.1").to_f

  # Capture only a subset of transactions in production
  config.environment = Rails.env

  # Filter sensitive data from being sent to Sentry
  config.send_default_pii = false
end
