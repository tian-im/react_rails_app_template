import type { Meta, StoryObj } from "@storybook/react";
import Modal from "../Modal";

const meta: Meta<typeof Modal> = {
  title: "UI/Modal",
  component: Modal,
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Dialog: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal>
          <Modal.Box>
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">
              Press ESC key or click the button below to close
            </p>
            <Modal.Action>
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </Modal.Action>
          </Modal.Box>
        </Modal>
      </div>
    );
  },
};

export const DialogClickOutside: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal>
          <Modal.Box>
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">Press ESC key or click outside to close</p>
          </Modal.Box>
          <Modal.Backdrop>
            <button>close</button>
          </Modal.Backdrop>
        </Modal>
      </div>
    );
  },
};

export const DialogWithCornerClose: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal>
          <Modal.Box>
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </form>
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">Press ESC key or click on ✕ button to close</p>
          </Modal.Box>
        </Modal>
      </div>
    );
  },
};

export const DialogCustomWidth: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal>
          <Modal.Box className="w-11/12 max-w-5xl">
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">Click the button below to close</p>
            <Modal.Action>
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </Modal.Action>
          </Modal.Box>
        </Modal>
      </div>
    );
  },
};

export const Responsive: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal bottom className="sm:modal-middle">
          <Modal.Box>
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">
              Press ESC key or click the button below to close
            </p>
            <Modal.Action>
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </Modal.Action>
          </Modal.Box>
        </Modal>
      </div>
    );
  },
};

export const PlacementTop: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal top>
          <Modal.Box>
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">This modal opens at the top.</p>
            <Modal.Action>
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </Modal.Action>
          </Modal.Box>
        </Modal>
      </div>
    );
  },
};

export const PlacementBottom: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal bottom>
          <Modal.Box>
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">This modal opens at the bottom.</p>
            <Modal.Action>
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </Modal.Action>
          </Modal.Box>
        </Modal>
      </div>
    );
  },
};

export const PlacementEnd: Story = {
  render: function Render() {
    return (
      <div className="flex justify-center">
        <button
          className="btn"
          onClick={(e) => {
            const dialog = e.currentTarget
              .nextElementSibling as HTMLDialogElement;
            dialog?.showModal();
          }}
        >
          open modal
        </button>
        <Modal end>
          <Modal.Box>
            <h3 className="font-bold text-lg">Hello!</h3>
            <p className="py-4">This modal opens at the end.</p>
            <Modal.Action>
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </Modal.Action>
          </Modal.Box>
        </Modal>
      </div>
    );
  },
};
