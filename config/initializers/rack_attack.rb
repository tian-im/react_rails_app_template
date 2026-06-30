# frozen_string_literal: true

class Rack::Attack
  ### Configure Cache ###

  Rack::Attack.cache.store = ActiveSupport::Cache::MemoryStore.new

  ### Throttle Spammy Clients ###

  # Throttle all requests by IP (300 req/min)
  throttle("req/ip", limit: 300, period: 60, &:ip)

  # Throttle POST/PUT/PATCH/DELETE requests (30 req/min)
  throttle("req/mutate/ip", limit: 30, period: 60) do |req|
    req.ip if %w[POST PUT PATCH DELETE].include?(req.request_method)
  end

  # Throttle login attempts by IP (5 req/20sec)
  throttle("logins/ip", limit: 5, period: 20) do |req|
    req.ip if req.path == "/login" && req.post?
  end

  # Block suspicious user agents (optional, uncomment to enable)
  # blocklist("block-bad-user-agents") do |req|
  #   req.user_agent =~ /(scrapy|curl|wget|python-requests)/i
  # end

  ### Custom Responses ###

  # Return 429 Too Many Requests for rate-limited clients
  self.throttled_responder = lambda { |_env|
    [
      429,
      { "Content-Type" => "text/plain" },
      ["Rate limit exceeded. Retry later.\n"]
    ]
  }

  # Return 403 Forbidden for blocked clients
  self.blocklisted_responder = lambda { |_env|
    [
      403,
      { "Content-Type" => "text/plain" },
      ["Forbidden\n"]
    ]
  }
end
