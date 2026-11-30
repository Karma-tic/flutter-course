import { Module } from '../../types';
import { modulesData as assembledModules } from './assemble';

/**
 * Module (part) metadata is generated from structure.ts so the sidebar,
 * roadmap and dashboard can never drift from the lesson data.
 */
export const modulesData: Module[] = assembledModules;

export const modules = modulesData;
