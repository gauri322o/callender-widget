
module.exports = {
  packagerConfig: {
    name: 'Little Calendar'
  },
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'little_calendar',
        authors: 'Little Calendar',
        description: 'A minimal Electron calendar app',
        setupExe: 'LittleCalendarSetup.exe'
      }
    }
  ]
};
