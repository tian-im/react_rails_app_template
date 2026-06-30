# frozen_string_literal: true

require 'rails_helper'

RSpec.describe "Health Check API" do
  describe "GET /api/health" do
    it "returns operational status and checks db connectivity" do
      get "/api/health"
      expect(response).to have_http_status(:ok)
      json = response.parsed_body
      expect(json["status"]).to eq("ok")
      expect(json["database"]).to eq("connected")
    end

    it "returns service unavailable when database is disconnected" do
      allow(ActiveRecord::Base).to receive(:connection).and_raise(StandardError)
      get "/api/health"
      expect(response).to have_http_status(:service_unavailable)
      json = response.parsed_body
      expect(json["status"]).to eq("error")
      expect(json["database"]).to eq("disconnected")
    end
  end
end
