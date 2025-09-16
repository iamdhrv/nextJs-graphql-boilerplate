import { useMemo } from 'react';
import { configManager } from '@/lib/config-manager';
import { ModuleConfig, PageConfig, FormFieldConfig } from '@/types/config';

/**
 * Hook for accessing module configurations
 * Provides reactive access to configuration data
 */
export function useConfig() {
  const getAllModules = useMemo(() => {
    return configManager.getAllModules();
  }, []);

  const getModule = useMemo(() => {
    return (moduleId: string): ModuleConfig | undefined => {
      return configManager.getModule(moduleId);
    };
  }, []);

  return {
    getAllModules,
    getModule,
  };
}

/**
 * Hook for accessing a specific module configuration
 * @param moduleId - Module identifier
 * @returns Module configuration and related utilities
 */
export function useModuleConfig(moduleId: string) {
  const moduleConfig = useMemo(() => {
    return configManager.getModule(moduleId);
  }, [moduleId]);

  const getFormFields = useMemo(() => {
    return (): FormFieldConfig[] => {
      return moduleConfig?.formFields || [];
    };
  }, [moduleConfig]);

  const getPageConfig = useMemo(() => {
    return (): PageConfig | undefined => {
      return moduleConfig?.pageConfig;
    };
  }, [moduleConfig]);

  return {
    module: moduleConfig,
    getFormFields,
    getPageConfig,
    isLoaded: !!moduleConfig,
  };
}

/**
 * Hook for accessing page and form configuration for a module
 * @param moduleId - Module identifier
 * @returns Page configuration and form fields
 */
export function usePageConfig(moduleId: string) {
  const moduleConfig = useMemo(() => {
    return configManager.getModule(moduleId);
  }, [moduleId]);

  const pageConfig = useMemo(() => {
    return moduleConfig?.pageConfig;
  }, [moduleConfig]);

  const formFields = useMemo(() => {
    return moduleConfig?.formFields || [];
  }, [moduleConfig]);

  const hasForm = useMemo(() => {
    return formFields.length > 0;
  }, [formFields]);

  const hasDataTable = useMemo(() => {
    return !!(moduleConfig?.columns && moduleConfig.columns.length > 0);
  }, [moduleConfig]);

  return {
    pageConfig,
    formFields,
    hasForm,
    hasDataTable,
    isLoaded: !!moduleConfig,
  };
}
