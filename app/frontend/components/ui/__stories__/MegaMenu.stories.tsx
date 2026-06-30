import type { Meta, StoryObj } from "@storybook/react";
import MegaMenu from "../MegaMenu";

const meta: Meta<typeof MegaMenu> = {
  title: "UI/MegaMenu",
  component: MegaMenu,
};

export default meta;
type Story = StoryObj<typeof MegaMenu>;

export const ResponsiveVertical: Story = {
  render: () => (
    <div className="w-full max-w-lg">
      <button className="btn sm:hidden" popoverTarget="mm-responsive">
        Menu
      </button>
      <MegaMenu
        id="mm-responsive"
        popover="auto"
        className="w-full p-2 border border-base-300 max-sm:megamenu-vertical"
      >
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-r1">Services</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-r1">
          <ul className="menu">
            <li>
              <button>Enterprise</button>
            </li>
            <li>
              <button>CRM software</button>
            </li>
            <li>
              <button>Security</button>
            </li>
            <li>
              <button>Consulting</button>
            </li>
          </ul>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-r2">AI</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-r2">
          <ul className="menu">
            <li>
              <button>AI infrastructure</button>
            </li>
            <li>
              <button>Image generation</button>
            </li>
            <li>
              <button>MCP servers</button>
            </li>
          </ul>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-r3">Cloud Solutions</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-r3">
          <ul className="menu">
            <li>
              <button>Cloud computing</button>
            </li>
            <li>
              <button>Storage solutions</button>
            </li>
            <li>
              <button>Database services</button>
            </li>
            <li>
              <button>CDN performance</button>
            </li>
          </ul>
        </MegaMenu.Panel>
      </MegaMenu>
    </div>
  ),
};

export const WideWithHorizontalMenus: Story = {
  render: () => (
    <div className="w-full max-w-lg">
      <button className="btn sm:hidden" popoverTarget="mm-wide">
        Menu
      </button>
      <MegaMenu
        wide
        id="mm-wide"
        popover="auto"
        className="w-full p-2 border border-base-300 max-sm:megamenu-vertical"
      >
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-w1">One</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-w1">
          <ul className="menu menu-horizontal">
            <li>
              <button>Enterprise</button>
            </li>
            <li>
              <button>CRM software</button>
            </li>
            <li>
              <button>Security</button>
            </li>
            <li>
              <button>Consulting</button>
            </li>
          </ul>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-w2">Two</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-w2">
          <ul className="menu menu-horizontal">
            <li>
              <button>AI infrastructure</button>
            </li>
            <li>
              <button>Image generation</button>
            </li>
            <li>
              <button>MCP servers</button>
            </li>
          </ul>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-w3">Three</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-w3">
          <ul className="menu menu-horizontal">
            <li>
              <button>Cloud computing</button>
            </li>
            <li>
              <button>Storage solutions</button>
            </li>
            <li>
              <button>Database services</button>
            </li>
            <li>
              <button>CDN performance</button>
            </li>
          </ul>
        </MegaMenu.Panel>
      </MegaMenu>
    </div>
  ),
};

export const WithNestedMenusAndImages: Story = {
  render: () => (
    <div className="w-full max-w-lg">
      <button className="btn sm:hidden" popoverTarget="mm-nested">
        Menu
      </button>
      <MegaMenu
        wide
        id="mm-nested"
        popover="auto"
        className="w-full p-2 border border-base-300 max-sm:megamenu-vertical"
      >
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-n1">One</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-n1">
          <div className="flex max-sm:flex-col items-start">
            <ul className="menu w-full md:menu-horizontal">
              <li>
                <button>Enterprise</button>
                <ul>
                  <li>
                    <button>CRM software</button>
                  </li>
                  <li>
                    <button>Marketing management</button>
                  </li>
                  <li>
                    <button>Security</button>
                  </li>
                  <li>
                    <button>Consulting</button>
                  </li>
                </ul>
              </li>
              <li>
                <button>Company</button>
                <ul>
                  <li>
                    <button>About us</button>
                  </li>
                  <li>
                    <button>Contact us</button>
                  </li>
                  <li>
                    <button>Privacy policy</button>
                  </li>
                  <li>
                    <button>Press kit</button>
                  </li>
                </ul>
              </li>
            </ul>
            <img
              src="https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp"
              className="md:max-w-sm max-md:w-auto"
              alt=""
            />
          </div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-n2">Two</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-n2">
          <div className="flex max-sm:flex-col items-start">
            <ul className="menu w-full md:menu-horizontal">
              <li>
                <button>Enterprise</button>
                <ul>
                  <li>
                    <button>CRM software</button>
                  </li>
                  <li>
                    <button>Marketing management</button>
                  </li>
                  <li>
                    <button>Security</button>
                  </li>
                  <li>
                    <button>Consulting</button>
                  </li>
                  <li>
                    <button>Privacy policy</button>
                  </li>
                  <li>
                    <button>Press kit</button>
                  </li>
                </ul>
              </li>
              <li>
                <button>Products</button>
                <ul>
                  <li>
                    <button>UI Kit</button>
                  </li>
                  <li>
                    <button>WordPress themes</button>
                  </li>
                  <li>
                    <button>WordPress plugins</button>
                  </li>
                  <li>
                    <button>Color picker app</button>
                  </li>
                  <li>
                    <button>About us</button>
                  </li>
                  <li>
                    <button>Contact us</button>
                  </li>
                </ul>
              </li>
            </ul>
            <img
              src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
              className="md:max-w-sm max-md:w-auto"
              alt=""
            />
          </div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-n3">Three</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-n3">
          <div className="flex max-sm:flex-col items-start">
            <ul className="menu w-full md:menu-horizontal">
              <li>
                <ul>
                  <li className="menu-title">Solutions</li>
                  <li>
                    <button>Design</button>
                  </li>
                  <li>
                    <button>Development</button>
                  </li>
                  <li>
                    <button>Hosting</button>
                  </li>
                  <li>
                    <button>Domain register</button>
                  </li>
                </ul>
              </li>
              <li>
                <ul>
                  <li className="menu-title">Products</li>
                  <li>
                    <button>UI Kit</button>
                  </li>
                  <li>
                    <button>Cloud Platform</button>
                  </li>
                  <li>
                    <button>Open source</button>
                  </li>
                  <li>
                    <ul>
                      <li>
                        <button>Auth management system</button>
                      </li>
                      <li>
                        <button>VScode theme</button>
                      </li>
                      <li>
                        <button>Color picker app</button>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <ul>
                  <li className="menu-title">Enterprise</li>
                  <li>
                    <button>CRM software</button>
                  </li>
                  <li>
                    <button>Marketing management</button>
                  </li>
                  <li>
                    <button>Security</button>
                  </li>
                  <li>
                    <button>Consulting</button>
                  </li>
                </ul>
              </li>
              <li>
                <ul>
                  <li className="menu-title">Company</li>
                  <li>
                    <button>About us</button>
                  </li>
                  <li>
                    <button>Contact us</button>
                  </li>
                  <li>
                    <button>Privacy policy</button>
                  </li>
                  <li>
                    <button>Press kit</button>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </MegaMenu.Panel>
      </MegaMenu>
    </div>
  ),
};

export const InNavbar: Story = {
  render: () => (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
      <div className="navbar-center">
        <MegaMenu
          full
          id="mm-navbar"
          popover="auto"
          className="max-sm:megamenu-vertical"
        >
          <MegaMenu.Active />
          <MegaMenu.Tab target="mm-d1">One</MegaMenu.Tab>
          <MegaMenu.Panel id="mm-d1">
            <div className="flex max-sm:flex-col items-start">
              <ul className="menu w-full md:menu-horizontal">
                <li>
                  <button>Enterprise</button>
                  <ul>
                    <li>
                      <button>CRM software</button>
                    </li>
                    <li>
                      <button>Marketing management</button>
                    </li>
                    <li>
                      <button>Security</button>
                    </li>
                    <li>
                      <button>Consulting</button>
                    </li>
                  </ul>
                </li>
                <li>
                  <button>Company</button>
                  <ul>
                    <li>
                      <button>About us</button>
                    </li>
                    <li>
                      <button>Contact us</button>
                    </li>
                    <li>
                      <button>Privacy policy</button>
                    </li>
                    <li>
                      <button>Press kit</button>
                    </li>
                  </ul>
                </li>
              </ul>
              <img
                src="https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp"
                className="md:max-w-sm max-md:hidden"
                alt=""
              />
            </div>
          </MegaMenu.Panel>
          <MegaMenu.Tab target="mm-d2">Two</MegaMenu.Tab>
          <MegaMenu.Panel id="mm-d2">
            <div className="flex max-sm:flex-col items-start">
              <ul className="menu w-full md:menu-horizontal">
                <li>
                  <button>Enterprise</button>
                  <ul>
                    <li>
                      <button>CRM software</button>
                    </li>
                    <li>
                      <button>Marketing management</button>
                    </li>
                    <li>
                      <button>Security</button>
                    </li>
                    <li>
                      <button>Consulting</button>
                    </li>
                    <li>
                      <button>Privacy policy</button>
                    </li>
                    <li>
                      <button>Press kit</button>
                    </li>
                  </ul>
                </li>
                <li>
                  <button>Products</button>
                  <ul>
                    <li>
                      <button>UI Kit</button>
                    </li>
                    <li>
                      <button>WordPress themes</button>
                    </li>
                    <li>
                      <button>WordPress plugins</button>
                    </li>
                    <li>
                      <button>Color picker app</button>
                    </li>
                    <li>
                      <button>About us</button>
                    </li>
                    <li>
                      <button>Contact us</button>
                    </li>
                  </ul>
                </li>
              </ul>
              <img
                src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
                className="md:max-w-sm max-md:hidden"
                alt=""
              />
            </div>
          </MegaMenu.Panel>
          <MegaMenu.Tab target="mm-d3">Three</MegaMenu.Tab>
          <MegaMenu.Panel id="mm-d3">
            <div className="flex max-sm:flex-col items-start">
              <ul className="menu w-full md:menu-horizontal">
                <li>
                  <button>Solutions</button>
                  <ul>
                    <li>
                      <button>Design</button>
                    </li>
                    <li>
                      <button>Development</button>
                    </li>
                    <li>
                      <button>Hosting</button>
                    </li>
                    <li>
                      <button>Domain register</button>
                    </li>
                  </ul>
                </li>
                <li>
                  <button>Products</button>
                  <ul>
                    <li>
                      <button>UI Kit</button>
                    </li>
                    <li>
                      <button>Open source</button>
                      <ul>
                        <li>
                          <button>Auth management system</button>
                        </li>
                        <li>
                          <button>VScode theme</button>
                        </li>
                        <li>
                          <button>Color picker app</button>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li>
                  <button>Company</button>
                  <ul>
                    <li>
                      <button>About us</button>
                    </li>
                    <li>
                      <button>Contact us</button>
                    </li>
                    <li>
                      <button>Privacy policy</button>
                    </li>
                    <li>
                      <button>Press kit</button>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </MegaMenu.Panel>
        </MegaMenu>
      </div>
      <div className="navbar-end">
        <button className="btn">Login</button>
        <button className="btn sm:hidden" popoverTarget="mm-navbar">
          Menu
        </button>
      </div>
    </div>
  ),
};

export const WithoutArrows: Story = {
  render: () => (
    <div className="w-full max-w-lg">
      <MegaMenu className="w-full p-2 border border-base-300">
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-e1" className="after:content-none">
          One
        </MegaMenu.Tab>
        <MegaMenu.Panel id="mm-e1">
          <div className="p-4">Content for the first item</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-e2" className="after:content-none">
          Two
        </MegaMenu.Tab>
        <MegaMenu.Panel id="mm-e2">
          <div className="p-4">Content for the second item</div>
        </MegaMenu.Panel>
      </MegaMenu>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-lg">
      <MegaMenu size="xs" className="w-full p-2 border border-base-300">
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-f1">One</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-f1">
          <div className="p-4">XS content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-f2">Two</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-f2">
          <div className="p-4">XS content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-f3">Three</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-f3">
          <div className="p-4">XS content</div>
        </MegaMenu.Panel>
      </MegaMenu>
      <MegaMenu size="sm" className="w-full p-2 border border-base-300">
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-g1">One</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-g1">
          <div className="p-4">SM content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-g2">Two</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-g2">
          <div className="p-4">SM content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-g3">Three</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-g3">
          <div className="p-4">SM content</div>
        </MegaMenu.Panel>
      </MegaMenu>
      <MegaMenu className="w-full p-2 border border-base-300">
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-h1">One</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-h1">
          <div className="p-4">MD content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-h2">Two</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-h2">
          <div className="p-4">MD content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-h3">Three</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-h3">
          <div className="p-4">MD content</div>
        </MegaMenu.Panel>
      </MegaMenu>
      <MegaMenu size="lg" className="w-full p-2 border border-base-300">
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-i1">One</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-i1">
          <div className="p-4">LG content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-i2">Two</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-i2">
          <div className="p-4">LG content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-i3">Three</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-i3">
          <div className="p-4">LG content</div>
        </MegaMenu.Panel>
      </MegaMenu>
      <MegaMenu size="xl" className="w-full p-2 border border-base-300">
        <MegaMenu.Active />
        <MegaMenu.Tab target="mm-j1">One</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-j1">
          <div className="p-4">XL content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-j2">Two</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-j2">
          <div className="p-4">XL content</div>
        </MegaMenu.Panel>
        <MegaMenu.Tab target="mm-j3">Three</MegaMenu.Tab>
        <MegaMenu.Panel id="mm-j3">
          <div className="p-4">XL content</div>
        </MegaMenu.Panel>
      </MegaMenu>
    </div>
  ),
};
