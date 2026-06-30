# frozen_string_literal: true

require 'rails_helper'

RSpec.describe HomeController do
  render_views

  describe "GET #index" do
    it "returns http success" do
      get :index
      expect(response).to have_http_status(:ok)
    end

    it "renders the SPA shell structure" do
      get :index
      expect(response.body).to include("<!DOCTYPE html>")
    end

    it "renders the page title" do
      get :index
      expect(response.body).to include("<title>app_name</title>")
    end

    it "renders the SPA mount point" do
      get :index
      expect(response.body).to include('<div id="root"></div>')
    end

    it "loads the Vite client" do
      get :index
      expect(response.body).to include("@vite/client")
    end

    it "loads the Vite entrypoint" do
      get :index
      expect(response.body).to include("entrypoints/main.tsx")
    end
  end
end
