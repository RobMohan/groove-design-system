import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import DocsLayout from './DocsLayout';

const renderAt = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <DocsLayout>page</DocsLayout>
    </MemoryRouter>
  );
const section = (name) => screen.getByRole('button', { name });

describe('DocsLayout navigation', () => {
  beforeEach(() => localStorage.clear());

  it('collapses and expands a section, keeping focus on its button', async () => {
    const user = userEvent.setup();
    renderAt();
    const button = section('Resources');
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
    expect(screen.queryByRole('link', { name: 'Changelog' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Color Tokens' })).toBeInTheDocument();

    await user.keyboard('{Enter}');
    expect(screen.getByRole('link', { name: 'Changelog' })).toBeInTheDocument();
  });

  it('remembers collapsed sections', async () => {
    const { unmount } = renderAt();
    await userEvent.click(section('Resources'));
    unmount();
    renderAt();
    expect(section('Resources')).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the section that holds the current page', () => {
    localStorage.setItem('groove-nav-collapsed', '["resources","components"]');
    renderAt('/changelog');
    expect(section('Resources')).toHaveAttribute('aria-expanded', 'true');
    expect(section('Components')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('link', { name: 'Changelog' })).toHaveAttribute('aria-current', 'page');
  });

  it('marks only one link as current when paths share a prefix', () => {
    renderAt('/button-group');
    expect(screen.getByRole('link', { name: 'Button Group' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Button' })).not.toHaveAttribute('aria-current');
  });
});
