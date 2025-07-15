# http-server ./file_storage/files/ -a localhost -p 8080
cd fileserver
./gradlew build
./gradlew bootrun
cd ..
