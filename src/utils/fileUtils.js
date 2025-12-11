/**
 * File Utilities
 * Helper functions for file operations
 */

import fs from 'fs/promises';
import path from 'path';

export const fileUtils = {
  /**
   * Check if file exists
   */
  fileExists: async (filePath) => {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Read file with error handling
   */
  readFile: async (filePath) => {
    try {
      return await fs.readFile(filePath, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to read file: ${error.message}`);
    }
  },

  /**
   * Write file with error handling
   */
  writeFile: async (filePath, content) => {
    try {
      await fs.writeFile(filePath, content, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to write file: ${error.message}`);
    }
  },

  /**
   * Delete file with error handling
   */
  deleteFile: async (filePath) => {
    try {
      await fs.unlink(filePath);
    } catch (error) {
      throw new Error(`Failed to delete file: ${error.message}`);
    }
  },

  /**
   * Create directory if it doesn't exist
   */
  ensureDir: async (dirPath) => {
    try {
      await fs.mkdir(dirPath, { recursive: true });
    } catch (error) {
      throw new Error(`Failed to create directory: ${error.message}`);
    }
  },

  /**
   * List files in directory
   */
  listFiles: async (dirPath) => {
    try {
      return await fs.readdir(dirPath);
    } catch (error) {
      throw new Error(`Failed to list files: ${error.message}`);
    }
  },

  /**
   * Get file size
   */
  getFileSize: async (filePath) => {
    try {
      const stats = await fs.stat(filePath);
      return stats.size;
    } catch (error) {
      throw new Error(`Failed to get file size: ${error.message}`);
    }
  },

  /**
   * Copy file
   */
  copyFile: async (source, destination) => {
    try {
      await fs.copyFile(source, destination);
    } catch (error) {
      throw new Error(`Failed to copy file: ${error.message}`);
    }
  },

  /**
   * Get file extension
   */
  getFileExtension: (filePath) => {
    return path.extname(filePath).toLowerCase().substring(1);
  },

  /**
   * Get file name without extension
   */
  getFileName: (filePath) => {
    return path.basename(filePath, path.extname(filePath));
  },
};
