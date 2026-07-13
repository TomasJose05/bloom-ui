import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Button } from '../Button/Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['elevated', 'outlined'] },
    padding: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Basic: Story = {
  args: {
    children: 'A simple card with some body content inside it.',
  },
};

export const WithHeaderAndFooter: Story = {
  args: {
    header: 'Project settings',
    children: 'Manage how this project behaves and who can access it.',
    footer: <Button size="sm">Save changes</Button>,
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    header: 'Outlined card',
    children: 'Uses a border instead of a shadow.',
  },
};
