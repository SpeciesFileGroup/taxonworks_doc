---
sidebarPosition: 65
---

# Backup
_As best practice, TW users should routinely make their own backups of their assets (e. g. data, images, pdfs)._

Backups are only as good as the people managing them. While those managing the instance of TW you use will have backup procedures in place (ask about them!) -- best practice (for all to sleep better at night) means being a good data-steward and making your own backups too. 

##  Overview

Backuping up your data in a TW project currently involves taking action on 3 tasks to download:
* SQL - The raw data, in database format, including community data
* Images
* Documents

### SQL

1. Login to your project
2. Access the `Project download and overview` task by navigating to `Tasks` and finding it there.  If you are a project administrator the `Task` is also linked to on the project's page under the `Data` section.
3. In the task now open, under `Export SQL`, scroll down and click on the `Generate` button. This opens to display the in-progress Download record screen.
4. Next you will see the `Status` says download is in progress. 
![shows the download task window with `Status` in progress](https://sfg.taxonworks.org/s/12w6m3)
5. Time to generate the download will vary. When finished, the `Status` message changes to `Ready to download`. Your page should auto-refresh, or you can reload the browser page. ![status now is ready to download](https://sfg.taxonworks.org/s/yxy50v)

7. In the left sidebar, Click `Download` to get your zip file. 
8. Note the `Total records (estimate)` only applies when downloading a single database table (not the whole dump).

### Images
_Images and Documents downloads follow the same exact same process, just navigate to `Filter Sources`._

Depending on the number of images in your project, you may be downloading multiple zipped files. 

1. Navigate to task `Filter Images`
2. Use the Housekeeping facet and search for all records created at 1900 onwards, that should capture everything.
3. Click `Filter`, you'll get a typical Filter result, paginated according to the number per page. Extend the page size up to the max allowed.
4.Cick `Select All` on the top right of the screen.
5. Go to the `Radial Linker` and Select `Images packager`.
6. In the images packager, the images will be subset to zipped files.  Click to download them.

###  Documents

_Downloading Documents (e.g. pdfs) and the related Source metadata works similarly to the process for images._

1. Navigate to task `Filter Sources`
2. Scroll down to and Select `with document` and Click `Filter`
3. Next, on the right side, use the check box to `Select All`
4. Then, on the right side, use the `Radial Linker` to Select `Documents packager`.
5. In the `Documents packager` task window, click on each zip file created.

## Considerations

* A Download is a TaxonWork record that is a temporary record with an attached file. They are periodically destroyed.  _The Downloads inside the software are not proxies for backups because they are temporary._  You can get back to the Download list through the Data tab. 
* Most SQL downloads will be 400 MB or larger, the majority of this is spatial data, the GeographicAreas tables, for example.
* Download speed depends primarily on the type of connection you have. It can range from seconds to 10s of minutes.
* Each zipped file includes a metadata file that can be useful for future reference.
* You might decide to download Images or Documents by **created_at** ranges, _no other attribute will ensure your files are sequentially covered in the search result._
* To learn more about backup best practices see the [Backup page on Wikipedia](https://en.wikipedia.org/wiki/Backup), in particular the [3-2-1 rule](https://en.wikipedia.org/wiki/Backup#3-2-1_backup_rule).
