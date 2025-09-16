import { ModuleConfig, FormFieldConfig } from '@/types/config';

/**
 * Configuration manager for handling module configurations
 * Provides centralized access to module definitions and validation
 */
export class ConfigManager {
  private static instance: ConfigManager;
  private configs: Map<string, ModuleConfig> = new Map();

  private constructor() {}

  /**
   * Get singleton instance of ConfigManager
   */
  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  /**
   * Register a module configuration
   * @param moduleId - Unique identifier for the module
   * @param config - Module configuration object
   */
  registerModule(moduleId: string, config: ModuleConfig): void {
    this.validateModuleConfig(config);
    this.configs.set(moduleId, config);
  }

  /**
   * Get module configuration by ID
   * @param moduleId - Module identifier
   * @returns Module configuration or undefined if not found
   */
  getModule(moduleId: string): ModuleConfig | undefined {
    return this.configs.get(moduleId);
  }

  /**
   * Get all registered modules
   * @returns Array of all module configurations
   */
  getAllModules(): ModuleConfig[] {
    return Array.from(this.configs.values());
  }

  /**
   * Get form fields for a specific module
   * @param moduleId - Module identifier
   * @returns Array of form field configurations
   */
  getFormFields(moduleId: string): FormFieldConfig[] {
    const moduleConfig = this.getModule(moduleId);
    return moduleConfig?.formFields || [];
  }

  /**
   * Validate module configuration structure
   * @param config - Module configuration to validate
   * @throws Error if configuration is invalid
   */
  private validateModuleConfig(config: ModuleConfig): void {
    if (!config.name) {
      throw new Error('Module configuration must have name');
    }

    if (!config.endpoints) {
      throw new Error('Module must have endpoints configuration');
    }

    // Validate form fields if present
    if (config.formFields) {
      config.formFields.forEach(field => {
        if (!field.key || !field.type) {
          throw new Error('Form field must have key and type');
        }
      });
    }

    // Validate columns if present
    if (config.columns) {
      config.columns.forEach(column => {
        if (!column.key) {
          throw new Error('DataTable column must have key');
        }
      });
    }
  }

  /**
   * Clear all registered configurations (useful for testing)
   */
  clear(): void {
    this.configs.clear();
  }
}

// Export singleton instance
export const configManager = ConfigManager.getInstance();
