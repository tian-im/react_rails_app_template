import type { Meta, StoryObj } from "@storybook/react";
import { Search, FileText, Mail, Lock, Phone, Globe } from "lucide-react";
import Input from "../Input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { placeholder: "Type here" },
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input placeholder="Default" />
      <Input color="neutral" placeholder="Neutral" />
      <Input color="primary" placeholder="Primary" />
      <Input color="secondary" placeholder="Secondary" />
      <Input color="accent" placeholder="Accent" />
      <Input color="info" placeholder="Info" />
      <Input color="success" placeholder="Success" />
      <Input color="warning" placeholder="Warning" />
      <Input color="error" placeholder="Error" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input size="xs" placeholder="XSmall" />
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium" />
      <Input size="lg" placeholder="Large" />
      <Input size="xl" placeholder="XLarge" />
    </div>
  ),
};

export const Ghost: Story = {
  args: { ghost: true, placeholder: "Ghost style" },
};

export const Disabled: Story = {
  args: { disabled: true, placeholder: "You can't touch this" },
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <label className="input">
        <Search className="h-[1em] opacity-50" />
        <Input plain className="grow" placeholder="Search" />
        <kbd className="kbd kbd-sm">⌘</kbd>
        <kbd className="kbd kbd-sm">K</kbd>
      </label>
      <label className="input">
        <FileText className="h-[1em] opacity-50" />
        <Input plain className="grow" placeholder="index.php" />
      </label>
      <label className="input">
        Path
        <Input plain className="grow" placeholder="src/app/" />
        <span className="badge badge-neutral badge-xs">Optional</span>
      </label>
    </div>
  ),
};

export const SearchInput: Story = {
  render: () => (
    <label className="input w-80">
      <Search className="h-[1em] opacity-50" />
      <Input
        plain
        type="search"
        className="grow"
        required
        placeholder="Search"
      />
    </label>
  ),
};

export const EmailInput: Story = {
  render: () => (
    <div className="w-80">
      <label className="input validator">
        <Mail className="h-[1em] opacity-50" />
        <Input plain type="email" required placeholder="mail@site.com" />
      </label>
      <div className="validator-hint hidden">Enter valid email address</div>
    </div>
  ),
};

export const PasswordInput: Story = {
  render: () => (
    <div className="w-80">
      <label className="input validator">
        <Lock className="h-[1em] opacity-50" />
        <Input
          plain
          type="password"
          required
          placeholder="Password"
          minLength={8}
          pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
          title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
        />
      </label>
      <p className="validator-hint hidden">
        Must be more than 8 characters, including
        <br />
        At least one number
        <br />
        At least one lowercase letter
        <br />
        At least one uppercase letter
      </p>
    </div>
  ),
};

export const PhoneInput: Story = {
  render: () => (
    <div className="w-80">
      <label className="input validator">
        <Phone className="h-[1em] opacity-50" />
        <Input
          plain
          type="tel"
          className="tabular-nums"
          required
          placeholder="Phone"
          pattern="[0-9]*"
          minLength={10}
          maxLength={10}
          title="Must be 10 digits"
        />
      </label>
      <p className="validator-hint">Must be 10 digits</p>
    </div>
  ),
};

export const UrlInput: Story = {
  render: () => (
    <div className="w-80">
      <label className="input validator">
        <Globe className="h-[1em] opacity-50" />
        <Input
          plain
          type="url"
          required
          placeholder="https://"
          defaultValue="https://"
          pattern="^(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\-].*[a-zA-Z0-9])?\.)+[a-zA-Z].*$"
          title="Must be valid URL"
        />
      </label>
      <p className="validator-hint">Must be valid URL</p>
    </div>
  ),
};

export const DateInput: Story = {
  args: { type: "date" },
};

export const TimeInput: Story = {
  args: { type: "time" },
};

export const DateTimeInput: Story = {
  render: () => <Input type="datetime-local" />,
};

export const NumberInput: Story = {
  render: () => (
    <form className="w-80">
      <Input
        type="number"
        className="input validator"
        required
        placeholder="Type a number between 1 to 10"
        min={1}
        max={10}
        title="Must be between 1 to 10"
      />
      <p className="validator-hint">Must be between 1 to 10</p>
    </form>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset w-80">
      <legend className="fieldset-legend">What is your name?</legend>
      <Input placeholder="Type here" />
      <p className="label">Optional</p>
    </fieldset>
  ),
};

export const Datalist: Story = {
  render: () => (
    <div>
      <Input list="browsers" placeholder="Which browser do you use" />
      <datalist id="browsers">
        <option value="Chrome" />
        <option value="Firefox" />
        <option value="Safari" />
        <option value="Opera" />
        <option value="Edge" />
      </datalist>
    </div>
  ),
};
