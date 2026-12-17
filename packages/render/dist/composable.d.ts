import type { FormSchema } from '@agentprismform/core';
import type { ResolvedFormGroup } from './types';
import { type ResolveOptions } from './resolve';
export interface FormRenderState {
    groups: ResolvedFormGroup[];
}
export declare function createFormRenderState(schema: FormSchema, fieldStates?: Record<string, {
    disabled?: boolean;
    visible?: boolean;
}>, options?: ResolveOptions): FormRenderState & {
    update: (fs: typeof fieldStates) => void;
};
