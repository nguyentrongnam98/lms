import {
  Stack, Grid, Container, Button, Input, Textarea, Checkbox, Select, Card, Badge,
  Avatar, Skeleton, EmptyState, ProgressBar, Dialog, Tabs, Accordion, DropdownMenu,
  Tooltip, Popover, ConfirmDialog, toast,
} from '@/shared/ui';
import { Inbox, MoreVertical } from 'lucide-react';
import { useState } from 'react';

export function UiShowcase() {
  const [checked, setChecked] = useState(false);

  return (
    <Container>
      <Stack gap="xl" className="py-8">
        <h1 className="text-3xl font-bold">Design System</h1>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Buttons</h2>
          <Stack direction="row" gap="sm">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="link">Link</Button>
            <Button loading>Loading</Button>
            <Button asChild><a href="#x">As link</a></Button>
          </Stack>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Form inputs</h2>
          <Stack gap="sm" className="max-w-md">
            <Input placeholder="Email" />
            <Input placeholder="With error" error />
            <Textarea placeholder="Description" rows={3} />
            <Stack direction="row" align="center" gap="sm">
              <Checkbox checked={checked} onCheckedChange={(v) => setChecked(v === true)} id="cb" />
              <label htmlFor="cb" className="text-sm">Accept terms</label>
            </Stack>
            <Select>
              <Select.Trigger><Select.Value placeholder="Pick one" /></Select.Trigger>
              <Select.Content>
                <Select.Item value="a">A</Select.Item>
                <Select.Item value="b">B</Select.Item>
              </Select.Content>
            </Select>
          </Stack>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Display</h2>
          <Grid cols={3} gap="md">
            <Card>
              <Card.Header><Card.Title>Card title</Card.Title><Card.Description>A description.</Card.Description></Card.Header>
              <Card.Content>Body content.</Card.Content>
            </Card>
            <Stack gap="sm">
              <Stack direction="row" gap="sm"><Badge>default</Badge><Badge variant="primary">primary</Badge><Badge variant="success">success</Badge><Badge variant="danger">danger</Badge><Badge variant="outline">outline</Badge></Stack>
              <Avatar><Avatar.Image src="https://i.pravatar.cc/100" alt="" /><Avatar.Fallback>JD</Avatar.Fallback></Avatar>
              <ProgressBar value={62} ariaLabel="progress" />
            </Stack>
            <Stack gap="sm">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-20 w-full" />
            </Stack>
          </Grid>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Empty state</h2>
          <EmptyState
            icon={<Inbox className="h-10 w-10" />}
            title="No items yet"
            description="Add your first one to get started."
            action={<Button>Add item</Button>}
          />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Tabs</h2>
          <Tabs defaultValue="a">
            <Tabs.List>
              <Tabs.Trigger value="a">Overview</Tabs.Trigger>
              <Tabs.Trigger value="b">Details</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="a">Overview content</Tabs.Content>
            <Tabs.Content value="b">Details content</Tabs.Content>
          </Tabs>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Accordion</h2>
          <Accordion type="single" collapsible>
            <Accordion.Item value="q1">
              <Accordion.Trigger>Question 1</Accordion.Trigger>
              <Accordion.Content>Answer 1</Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="q2">
              <Accordion.Trigger>Question 2</Accordion.Trigger>
              <Accordion.Content>Answer 2</Accordion.Content>
            </Accordion.Item>
          </Accordion>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Overlays</h2>
          <Stack direction="row" gap="sm">
            <Dialog>
              <Dialog.Trigger asChild><Button>Open dialog</Button></Dialog.Trigger>
              <Dialog.Content>
                <Dialog.Title>Dialog title</Dialog.Title>
                <Dialog.Description>Body of the dialog.</Dialog.Description>
              </Dialog.Content>
            </Dialog>
            <ConfirmDialog
              title="Delete item?"
              description="This action cannot be undone."
              variant="danger"
              confirmLabel="Delete"
              onConfirm={() => toast({ title: 'Deleted', variant: 'success' })}
              trigger={<Button variant="danger">Confirm dialog</Button>}
            />
            <DropdownMenu>
              <DropdownMenu.Trigger asChild>
                <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content>
                <DropdownMenu.Label>Actions</DropdownMenu.Label>
                <DropdownMenu.Item>Edit</DropdownMenu.Item>
                <DropdownMenu.Separator />
                <DropdownMenu.Item>Delete</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
            <Tooltip>
              <Tooltip.Trigger asChild><Button variant="secondary">Hover me</Button></Tooltip.Trigger>
              <Tooltip.Content>Helpful hint</Tooltip.Content>
            </Tooltip>
            <Popover>
              <Popover.Trigger asChild><Button variant="secondary">Popover</Button></Popover.Trigger>
              <Popover.Content>Popover content</Popover.Content>
            </Popover>
            <Button onClick={() => toast({ title: 'Toast fired', description: 'It works.' })}>
              Fire toast
            </Button>
          </Stack>
        </section>
      </Stack>
    </Container>
  );
}
