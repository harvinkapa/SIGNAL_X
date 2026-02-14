'use server';
/**
 * @fileOverview A Genkit flow for intelligently optimizing SOS message routes in a mesh network.
 *
 * - intelligentSosRouteOptimization - A function that handles the AI-powered route optimization process.
 * - IntelligentSosRouteOptimizationInput - The input type for the intelligentSosRouteOptimization function.
 * - IntelligentSosRouteOptimizationOutput - The return type for the intelligentSosRouteOptimization function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IntelligentSosRouteOptimizationInputSchema = z.object({
  senderDeviceId: z.string().describe('The ID of the device sending the SOS message.'),
  messageContent: z.string().describe('The content of the SOS message.'),
  devices: z.array(
    z.object({
      deviceId: z.string().describe('Unique identifier for the device.'),
      location: z.object({
        latitude: z.number().describe('Latitude of the device.'),
        longitude: z.number().describe('Longitude of the device.'),
      }).describe('Geographical coordinates of the device.'),
      signalStrength: z.number().min(0).max(100).describe('Signal strength to the nearest available device or internet gateway (0-100%).'),
      batteryLevel: z.number().min(0).max(100).describe('Current battery level of the device (0-100%).'),
      canAccessInternet: z.boolean().optional().describe('Whether this device currently has internet access.'),
    })
  ).describe('An array of all available devices in the mesh network, including the sender.'),
});
export type IntelligentSosRouteOptimizationInput = z.infer<typeof IntelligentSosRouteOptimizationInputSchema>;

const IntelligentSosRouteOptimizationOutputSchema = z.object({
  optimizedRoute: z.array(z.string()).describe('An ordered array of device IDs representing the optimal multi-hop relay path, starting from the sender and ending with a device capable of reaching emergency services or the internet.'),
  explanation: z.string().describe('A detailed explanation of why this particular route was chosen, considering factors like signal strength, battery levels, and proximity to internet access.'),
  estimatedDeliveryTimeSeconds: z.number().describe('The estimated time in seconds for the message to reach its destination via the optimized route.'),
  confidenceScore: z.number().min(0).max(1).describe('A confidence score (0-1) indicating the reliability of this route.'),
});
export type IntelligentSosRouteOptimizationOutput = z.infer<typeof IntelligentSosRouteOptimizationOutputSchema>;

export async function intelligentSosRouteOptimization(input: IntelligentSosRouteOptimizationInput): Promise<IntelligentSosRouteOptimizationOutput> {
  return intelligentSosRouteOptimizationFlow(input);
}

const intelligentSosRouteOptimizationPrompt = ai.definePrompt({
  name: 'intelligentSosRouteOptimizationPrompt',
  input: { schema: IntelligentSosRouteOptimizationInputSchema },
  output: { schema: IntelligentSosRouteOptimizationOutputSchema },
  prompt: `You are an AI assistant specialized in optimizing communication routes in emergency mesh networks. Your goal is to find the most robust and timely multi-hop relay path for an SOS message, maximizing its chance of reaching an internet-connected device or emergency services.\n\nAnalyze the provided device information, considering device locations, signal strengths, battery levels, and internet access capabilities to determine the optimal route from the sender to a device that can relay the message to the internet or emergency services. If no internet-connected device is found, prioritize a path that maximizes the chance of future connection, or simply the most robust path.\n\nSender Device ID: {{{senderDeviceId}}}\nSOS Message Content: {{{messageContent}}}\n\nAvailable Devices:\n{{#each devices}}\n  - Device ID: {{{deviceId}}}\n    Location: ({{{location.latitude}}}, {{{location.longitude}}})\n    Signal Strength: {{{signalStrength}}}%\n    Battery Level: {{{batteryLevel}}}%\n    Internet Access: {{#if canAccessInternet}}Yes{{else}}No{{/if}}\n{{/each}}\n\nBased on this data, identify the most robust and timely multi-hop relay path. Ensure the path is a logical sequence of devices that could actually relay the message. Provide an estimated delivery time and a confidence score for the chosen route.`,
});

const intelligentSosRouteOptimizationFlow = ai.defineFlow(
  {
    name: 'intelligentSosRouteOptimizationFlow',
    inputSchema: IntelligentSosRouteOptimizationInputSchema,
    outputSchema: IntelligentSosRouteOptimizationOutputSchema,
  },
  async (input) => {
    const { output } = await intelligentSosRouteOptimizationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate optimized SOS route.');
    }
    return output;
  }
);
