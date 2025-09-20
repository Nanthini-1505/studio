'use client';
import type { Flashcard } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  handleGenerateFromTopic,
  handleGenerateFromText,
} from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb, FileText, Send } from 'lucide-react';

interface FlashcardGeneratorProps {
  setIsLoading: (isLoading: boolean) => void;
  setFlashcards: (flashcards: Flashcard[]) => void;
  setError: (error: string | null) => void;
  disabled: boolean;
}

const formSchema = z.object({
  type: z.enum(['topic', 'text']),
  topic: z.string().optional(),
  text: z.string().optional(),
  cardLimit: z.number().min(1).max(20),
});

type FormData = z.infer<typeof formSchema>;

export function FlashcardGenerator({
  setIsLoading,
  setFlashcards,
  setError,
  disabled,
}: FlashcardGeneratorProps) {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: 'topic',
      topic: '',
      text: '',
      cardLimit: 10,
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);
    setFlashcards([]);

    let result;
    if (data.type === 'topic') {
      result = await handleGenerateFromTopic({
        topic: data.topic || '',
        numberOfCards: data.cardLimit,
      });
    } else {
      result = await handleGenerateFromText({
        text: data.text || '',
        cardLimit: data.cardLimit,
      });
    }

    setIsLoading(false);
    if (result.success && result.data) {
      setFlashcards(result.data);
      toast({
        title: 'Success!',
        description: `${result.data.length} flashcards generated.`,
      });
    } else {
      setError(result.error || 'An unknown error occurred.');
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Failed to generate flashcards.',
      });
    }
  };

  const currentTab = form.watch('type');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Flashcards</CardTitle>
        <CardDescription>
          Generate new flashcards using AI from a topic or your own text.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Tabs
              defaultValue="topic"
              className="w-full"
              onValueChange={(value) => form.setValue('type', value as 'topic' | 'text')}
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="topic">
                  <Lightbulb />
                  From Topic
                </TabsTrigger>
                <TabsTrigger value="text">
                  <FileText />
                  From Text
                </TabsTrigger>
              </TabsList>
              <TabsContent value="topic" className="pt-4">
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topic</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., The Roman Empire" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>
              <TabsContent value="text" className="pt-4">
                <FormField
                  control={form.control}
                  name="text"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Text</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your notes or a paragraph here..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>
            </Tabs>

            <FormField
              control={form.control}
              name="cardLimit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Number of Cards: {field.value}
                  </FormLabel>
                  <FormControl>
                    <Slider
                      min={1}
                      max={20}
                      step={1}
                      defaultValue={[10]}
                      onValueChange={(value) => field.onChange(value[0])}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={disabled}>
              <Send />
              Generate Flashcards
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
