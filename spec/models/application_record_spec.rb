# frozen_string_literal: true

require 'rails_helper'

RSpec.describe ApplicationRecord do
  it "is a primary abstract class" do
    expect(described_class.abstract_class?).to be true
  end

  it "inherits from ActiveRecord::Base" do
    expect(described_class.superclass).to eq ActiveRecord::Base
  end
end
