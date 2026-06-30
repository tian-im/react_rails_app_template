# frozen_string_literal: true

Rails.application.routes.draw do
  namespace :api do
    get "health", to: "health#index"
  end

  get "*path", to: "home#index", constraints: lambda { |req|
    !req.path.start_with?("/api/") && !req.path.start_with?("/vite/")
  }
  root to: "home#index"
end
