# frozen_string_literal: true

require 'rails_helper'

RSpec.describe ApplicationMailer do
  it "has a default from address" do
    expect(described_class.default[:from]).to eq("from@example.com")
  end

  it "has a default layout" do
    expect(described_class._layout).to eq("mailer")
  end
end
