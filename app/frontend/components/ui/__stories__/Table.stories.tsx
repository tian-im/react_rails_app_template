import type { Meta, StoryObj } from "@storybook/react";
import Table from "../Table";

const meta: Meta<typeof Table> = {
  title: "UI/Table",
  component: Table,
};

export default meta;
type Story = StoryObj<typeof Table>;

const sampleData = [
  {
    id: 1,
    name: "Cy Ganderton",
    job: "Quality Control Specialist",
    color: "Blue",
  },
  {
    id: 2,
    name: "Hart Hagerty",
    job: "Desktop Support Technician",
    color: "Purple",
  },
  { id: 3, name: "Brice Swyre", job: "Tax Accountant", color: "Red" },
];

const sizeData = [
  {
    id: 1,
    name: "Cy Ganderton",
    job: "Quality Control Specialist",
    company: "Littel, Schaden and Vandervort",
    location: "Canada",
    login: "12/16/2020",
    color: "Blue",
  },
  {
    id: 2,
    name: "Hart Hagerty",
    job: "Desktop Support Technician",
    company: "Zemlak, Daniel and Leannon",
    location: "United States",
    login: "12/5/2020",
    color: "Purple",
  },
  {
    id: 3,
    name: "Brice Swyre",
    job: "Tax Accountant",
    company: "Carroll Group",
    location: "China",
    login: "8/15/2020",
    color: "Red",
  },
  {
    id: 4,
    name: "Marjy Ferencz",
    job: "Office Assistant I",
    company: "Rowe-Schoen",
    location: "Russia",
    login: "3/25/2021",
    color: "Crimson",
  },
  {
    id: 5,
    name: "Yancy Tear",
    job: "Community Outreach Specialist",
    company: "Wyman-Ledner",
    location: "Brazil",
    login: "5/22/2020",
    color: "Indigo",
  },
  {
    id: 6,
    name: "Irma Vasilik",
    job: "Editor",
    company: "Wiza, Bins and Emard",
    location: "Venezuela",
    login: "12/8/2020",
    color: "Purple",
  },
  {
    id: 7,
    name: "Meghann Durtnal",
    job: "Staff Accountant IV",
    company: "Schuster-Schimmel",
    location: "Philippines",
    login: "2/17/2021",
    color: "Yellow",
  },
];

const visualData = [
  {
    id: 1,
    name: "Hart Hagerty",
    country: "United States",
    company: "Zemlak, Daniel and Leannon",
    role: "Desktop Support Technician",
    color: "Purple",
  },
  {
    id: 2,
    name: "Brice Swyre",
    country: "China",
    company: "Carroll Group",
    role: "Tax Accountant",
    color: "Red",
  },
  {
    id: 3,
    name: "Marjy Ferencz",
    country: "Russia",
    company: "Rowe-Schoen",
    role: "Office Assistant I",
    color: "Crimson",
  },
  {
    id: 4,
    name: "Yancy Tear",
    country: "Brazil",
    company: "Wyman-Ledner",
    role: "Community Outreach Specialist",
    color: "Indigo",
  },
];

export const Default: Story = {
  render: () => (
    <div className="overflow-x-auto">
      <Table>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Job</th>
            <th>Favorite Color</th>
          </tr>
        </thead>
        <tbody>
          {sampleData.map((row) => (
            <tr key={row.id}>
              <th>{row.id}</th>
              <td>{row.name}</td>
              <td>{row.job}</td>
              <td>{row.color}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ),
};

export const WithBorderAndBackground: Story = {
  render: () => (
    <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
      <Table>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Job</th>
            <th>Favorite Color</th>
          </tr>
        </thead>
        <tbody>
          {sampleData.map((row) => (
            <tr key={row.id}>
              <th>{row.id}</th>
              <td>{row.name}</td>
              <td>{row.job}</td>
              <td>{row.color}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ),
};

export const WithActiveRow: Story = {
  render: () => (
    <div className="overflow-x-auto">
      <Table>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Job</th>
            <th>Favorite Color</th>
          </tr>
        </thead>
        <tbody>
          {sampleData.map((row) => (
            <tr
              key={row.id}
              className={row.id === 1 ? "bg-base-200" : undefined}
            >
              <th>{row.id}</th>
              <td>{row.name}</td>
              <td>{row.job}</td>
              <td>{row.color}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ),
};

export const WithHoverHighlight: Story = {
  render: () => (
    <div className="overflow-x-auto">
      <Table>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Job</th>
            <th>Favorite Color</th>
          </tr>
        </thead>
        <tbody>
          {sampleData.map((row) => (
            <tr
              key={row.id}
              className={row.id === 2 ? "hover:bg-base-300" : undefined}
            >
              <th>{row.id}</th>
              <td>{row.name}</td>
              <td>{row.job}</td>
              <td>{row.color}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ),
};

export const Zebra: Story = {
  render: () => (
    <div className="overflow-x-auto">
      <Table zebra>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Job</th>
            <th>Favorite Color</th>
          </tr>
        </thead>
        <tbody>
          {sampleData.map((row) => (
            <tr key={row.id}>
              <th>{row.id}</th>
              <td>{row.name}</td>
              <td>{row.job}</td>
              <td>{row.color}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <div key={size} className="overflow-x-auto">
          <Table size={size}>
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Job</th>
                <th>Company</th>
                <th>Location</th>
                <th>Last Login</th>
                <th>Color</th>
              </tr>
            </thead>
            <tbody>
              {sizeData.map((row) => (
                <tr key={row.id}>
                  <th>{row.id}</th>
                  <td>{row.name}</td>
                  <td>{row.job}</td>
                  <td>{row.company}</td>
                  <td>{row.location}</td>
                  <td>{row.login}</td>
                  <td>{row.color}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th></th>
                <td>Name</td>
                <td>Job</td>
                <td>Company</td>
                <td>Location</td>
                <td>Last Login</td>
                <td>Color</td>
              </tr>
            </tfoot>
          </Table>
        </div>
      ))}
    </div>
  ),
};

export const WithPinRows: Story = {
  render: () => (
    <div className="overflow-x-auto h-96">
      <Table pinRows className="bg-base-200">
        <thead>
          <tr>
            <th>A</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ant-Man</td>
          </tr>
          <tr>
            <td>Aquaman</td>
          </tr>
          <tr>
            <td>Asterix</td>
          </tr>
          <tr>
            <td>The Atom</td>
          </tr>
          <tr>
            <td>The Avengers</td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th>B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Batgirl</td>
          </tr>
          <tr>
            <td>Batman</td>
          </tr>
          <tr>
            <td>Batwoman</td>
          </tr>
          <tr>
            <td>Black Canary</td>
          </tr>
          <tr>
            <td>Black Panther</td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th>C</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Captain America</td>
          </tr>
          <tr>
            <td>Captain Marvel</td>
          </tr>
          <tr>
            <td>Catwoman</td>
          </tr>
          <tr>
            <td>Conan the Barbarian</td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th>S</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Spider-Man</td>
          </tr>
          <tr>
            <td>Superman</td>
          </tr>
        </tbody>
      </Table>
    </div>
  ),
};

export const WithPinRowsAndCols: Story = {
  render: () => (
    <div className="overflow-x-auto h-96 w-96">
      <Table size="xs" pinRows pinCols>
        <thead>
          <tr>
            <th></th>
            <td>Name</td>
            <td>Job</td>
            <td>Location</td>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sampleData.map((row) => (
            <tr key={row.id}>
              <th>{row.id}</th>
              <td>{row.name}</td>
              <td>{row.job}</td>
              <td>Location {row.id}</td>
              <th>{row.id}</th>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th></th>
            <td>Name</td>
            <td>Job</td>
            <td>Location</td>
            <th></th>
          </tr>
        </tfoot>
      </Table>
    </div>
  ),
};

export const WithVisualElements: Story = {
  render: () => (
    <div className="overflow-x-auto">
      <Table>
        <thead>
          <tr>
            <th>
              <label>
                <input type="checkbox" className="checkbox" />
              </label>
            </th>
            <th>Name</th>
            <th>Job</th>
            <th>Favorite Color</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {visualData.map((row) => (
            <tr key={row.id}>
              <th>
                <label>
                  <input type="checkbox" className="checkbox" />
                </label>
              </th>
              <td>
                <div className="flex items-center gap-3">
                  <div className="avatar">
                    <div className="w-12 h-12 mask mask-squircle bg-base-300 flex items-center justify-center text-xs font-bold text-base-content">
                      {row.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  </div>
                  <div>
                    <div className="font-bold">{row.name}</div>
                    <div className="text-sm opacity-50">{row.country}</div>
                  </div>
                </div>
              </td>
              <td>
                {row.company}
                <br />
                <span className="badge badge-ghost badge-sm">{row.role}</span>
              </td>
              <td>{row.color}</td>
              <th>
                <button className="btn btn-ghost btn-xs">details</button>
              </th>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>
              <label>
                <input type="checkbox" className="checkbox" />
              </label>
            </th>
            <td>Name</td>
            <td>Job</td>
            <td>Favorite Color</td>
            <th></th>
          </tr>
        </tfoot>
      </Table>
    </div>
  ),
};

export const WithFieldset: Story = {
  render: () => (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box">
      <legend className="fieldset-legend">Team Members</legend>
      <div className="overflow-x-auto">
        <Table zebra>
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row) => (
              <tr key={row.id}>
                <th>{row.id}</th>
                <td>{row.name}</td>
                <td>{row.job}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </fieldset>
  ),
};
