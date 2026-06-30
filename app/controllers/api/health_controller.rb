# frozen_string_literal: true

class Api::HealthController < ActionController::API
  def index
    db_active = begin
      ActiveRecord::Base.connection.execute("SELECT 1")
      true
    rescue StandardError
      false
    end

    if db_active
      render json: { status: "ok", database: "connected", timestamp: Time.current }
    else
      render json: { status: "error", database: "disconnected" }, status: :service_unavailable
    end
  end
end
