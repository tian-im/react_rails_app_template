import type { Meta, StoryObj } from "@storybook/react";
import Input from "../Input";
import Select from "../Select";
import Validator from "../Validator";

const meta: Meta<{ children?: React.ReactNode }> = {
  title: "UI/Validator",
  component: Validator.Hint,
};

export default meta;
type Story = StoryObj;

export const Email: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        className="validator"
        type="email"
        required
        placeholder="mail@site.com"
        autoComplete="false"
      />
    </form>
  ),
};

export const WithHint: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        className="validator"
        type="email"
        required
        placeholder="mail@site.com"
        autoComplete="false"
      />
      <Validator.Hint>Enter valid email address</Validator.Hint>
    </form>
  ),
};

export const Password: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        type="password"
        className="validator"
        required
        placeholder="Password"
        minLength={8}
        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
        title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
      />
      <Validator.Hint>
        Must be more than 8 characters, including
        <br />
        At least one number
        <br />
        At least one lowercase letter
        <br />
        At least one uppercase letter
      </Validator.Hint>
    </form>
  ),
};

export const Username: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        type="text"
        className="validator"
        required
        placeholder="Username"
        pattern="[A-Za-z][A-Za-z0-9\-]*"
        minLength={3}
        maxLength={30}
        title="Only letters, numbers or dash"
      />
      <Validator.Hint>
        Must be 3 to 30 characters
        <br />
        containing only letters, numbers or dash
      </Validator.Hint>
    </form>
  ),
};

export const Phone: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        type="tel"
        className="validator tabular-nums"
        required
        placeholder="Phone"
        pattern="[0-9]*"
        minLength={10}
        maxLength={10}
        title="Must be 10 digits"
      />
      <Validator.Hint>Must be 10 digits</Validator.Hint>
    </form>
  ),
};

export const Url: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        type="url"
        className="validator"
        required
        placeholder="https://"
        defaultValue="https://"
        pattern="^(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\-].*[a-zA-Z0-9])?\.)+[a-zA-Z].*$"
        title="Must be valid URL"
      />
      <Validator.Hint>Must be valid URL</Validator.Hint>
    </form>
  ),
};

export const DateInput: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        type="date"
        className="validator"
        required
        placeholder="Pick a date in 2025"
        min="2025-01-01"
        max="2025-12-31"
        title="Must be 2025"
      />
      <Validator.Hint>Must be 2025</Validator.Hint>
    </form>
  ),
};

export const NumberInput: Story = {
  render: () => (
    <form className="w-full max-w-xs">
      <Input
        type="number"
        className="validator"
        required
        placeholder="Type a number between 1 to 10"
        min={1}
        max={10}
        title="Must be between 1 to 10"
      />
      <Validator.Hint>Must be between 1 to 10</Validator.Hint>
    </form>
  ),
};

export const Checkbox: Story = {
  render: () => (
    <form autoComplete="off">
      <input
        type="checkbox"
        className="checkbox validator"
        required
        title="Required"
      />
      <Validator.Hint>Required</Validator.Hint>
    </form>
  ),
};

export const ToggleHint: Story = {
  render: () => (
    <form autoComplete="off">
      <input
        type="checkbox"
        className="toggle validator"
        required
        title="Required"
      />
      <Validator.Hint>Required</Validator.Hint>
    </form>
  ),
};

export const SelectValidator: Story = {
  render: () => (
    <form autoComplete="off" className="w-full max-w-xs">
      <Select className="validator" required>
        <option disabled selected value="">
          Choose:
        </option>
        <option>Tabs</option>
        <option>Spaces</option>
      </Select>
      <Validator.Hint>Required</Validator.Hint>
      <button className="btn" type="submit">
        Submit form
      </button>
    </form>
  ),
};

export const FormValidation: Story = {
  render: () => (
    <form
      autoComplete="off"
      className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
    >
      <fieldset className="fieldset">
        <label className="label">Email</label>
        <Input
          type="email"
          className="validator"
          placeholder="Email"
          required
        />
        <Validator.Hint className="hidden">Required</Validator.Hint>
      </fieldset>
      <label className="fieldset">
        <span className="label">Password</span>
        <Input
          type="password"
          className="validator"
          placeholder="Password"
          required
        />
        <Validator.Hint className="hidden">Required</Validator.Hint>
      </label>
      <button className="btn btn-neutral mt-4" type="submit">
        Login
      </button>
      <button className="btn btn-ghost mt-1" type="reset">
        Reset
      </button>
    </form>
  ),
};
