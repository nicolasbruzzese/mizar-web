import {
  DEFAULT_COMMUNICATION_TONE,
  communicationToneConfigs,
  isCommunicationTone,
} from "@/config/communicationTones";
import type { CommunicationTone } from "@/types";

export interface CommunicationToneOption {
  value: CommunicationTone;
  label: string;
  description: string;
  example: string;
}

export { DEFAULT_COMMUNICATION_TONE, isCommunicationTone };

export const communicationToneOptions: readonly CommunicationToneOption[] =
  communicationToneConfigs.map(({ id, label, description, example }) => ({
    value: id,
    label,
    description,
    example,
  }));
